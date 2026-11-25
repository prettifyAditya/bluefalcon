
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import DataTable from "react-data-table-component";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

import { useCheckLoginQuery } from "@/store/slices/authAPISlice";
import {
  useGetAllStatesQuery,
  useUpdateStateActiveStatusMutation,
  useDeleteStateMutation,
  useGetCountriesWithStatesQuery,
} from "@/store/slices/stateAPISlice";
import { usePagePermission } from "../usePagePermission";
import styles from "../manage-page.module.css";

const PAGINATION_KEY = "manage-state-rows-v1";

export default function ManageStatePage() {
  const router = useRouter();

  const {
    data: checkData,
    isSuccess,
  } = useCheckLoginQuery(undefined, {
    refetchOnMountOrArgChange: true,
    pollingInterval: 180000,
    skipPollingIfUnfocused: true,
  });

  const pagePermission = usePagePermission(checkData);

  const {
    data,
    isLoading,
    isError,
    refetch,
  } = useGetAllStatesQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });
  const [updateStateActiveStatus, { isLoading: isUpdatingStatus }] = useUpdateStateActiveStatusMutation();

  const [deleteState, { isLoading: isDeleting }] = useDeleteStateMutation();
  const { data: countriesResponse } = useGetCountriesWithStatesQuery();
  const countries = Array.isArray(countriesResponse?.data) ? countriesResponse.data : [];
  const [selectedCountry, setSelectedCountry] = useState("");
  const [filterText, setFilterText] = useState("");
  const [selectedOption, setSelectedOption] = useState("");

  const [rowsPerPage, setRowsPerPage] = useState(() => {
    if (typeof window === "undefined") return 25;

    return Number(localStorage.getItem(PAGINATION_KEY)) || 25;
  });

  useEffect(() => {
    if (isSuccess && !checkData?.loggedIn) {
      router.push("/blue-falcon-admin/login");
    }
  }, [isSuccess, checkData?.loggedIn, router]);

  useEffect(() => {
    if (checkData?.loggedIn && pagePermission?.CanRead !== 1) {
      toast.error("You do not have permission to view this page.");
      router.push("/blue-falcon-admin/dashboard");
    }
  }, [checkData?.loggedIn, pagePermission?.CanRead, router]);

  const states = Array.isArray(data?.data) ? data.data : [];

  const handlePerRowsChange = (newPerPage) => {
    setRowsPerPage(newPerPage);

    if (typeof window !== "undefined") {
      localStorage.setItem(PAGINATION_KEY, String(newPerPage));
    }
  };

  const filteredData = useMemo(() => {
    const term = filterText.trim().toLowerCase();

    return states.filter((state) => {
      const matchesSearch = [
        state.StateID,
        state.CountryID,
        state.CountryName,
        state.StateName,
        state.StateNameUrl,
        state.CreateBy,
        state.CreateOn,
        state.UpdatedBy,
        state.UpdatedOn,
      ].some((value) =>
        String(value ?? "").toLowerCase().includes(term)
      );

      const matchesStatus =
        selectedOption === "" ||
        String(state.ActiveStatus) === selectedOption;

      const matchesCountry =
        selectedCountry === "" ||
        String(state.CountryID) === selectedCountry;

      return matchesSearch && matchesStatus && matchesCountry;
    });
  }, [states, filterText, selectedOption, selectedCountry]);

  const formatDateTime = (value) => {
    if (!value) return "";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "";

    return new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    })
      .format(date)
      .replace(/\b(am|pm)\b/i, (match) => match.toUpperCase());
  };

  const renderDateDetails = (dateValue, userValue) => {
    if (!dateValue) return null;

    return (
      <div className={styles.dateDetails}>
        <span>{formatDateTime(dateValue)}</span>
        <span> By {userValue || "-"}</span>
      </div>
    );
  };

  const handleStatusChange = async (state) => {
    if (pagePermission?.CanWrite !== 1) {
      toast.error("You do not have permission to update states.");
      return;
    }

    const nextStatus = Number(state.ActiveStatus) === 1 ? 0 : 1;

    if (
      !window.confirm(
        `Are you sure you want to ${
          nextStatus === 1 ? "activate" : "deactivate"
        } "${state.StateName}"?`
      )
    ) {
      return;
    }

    try {
      const response = await updateStateActiveStatus({
        StateID: state.StateID,
        ActiveStatus: nextStatus,
        UpdatedBy:
          checkData?.user?.FullName ||
          checkData?.user?.UserName ||
          checkData?.user?.Name ||
          "Admin Panel",
      }).unwrap();

      if (response.success) {
        toast.success(response.message || "State status updated.");
        refetch();
      } else {
        toast.error(response.message || "Could not update state status.");
      }
    } catch (error) {
      toast.error(
        error?.data?.message || "Could not update state status."
      );
    }
  };

  const handleDelete = async (state) => {
    if (pagePermission?.CanDelete !== 1) {
      toast.error("You do not have permission to delete states.");
      return;
    }

    if (!window.confirm(`Delete "${state.StateName}"?`)) return;

    try {
      const response = await deleteState(state.StateID).unwrap();

      if (response.success) {
        toast.success(response.message || "State deleted successfully.");
        refetch();
      } else {
        toast.error(response.message || "Could not delete state.");
      }
    } catch (error) {
      toast.error(error?.data?.message || "Could not delete state.");
    }
  };

  const columns = [
    {
      name: "State",
      selector: (row) => row.StateName || "",
      sortable: true,
      grow: 2,
      minWidth: "190px",
      cell: (row) =>
        isLoading ? (
          <div className={styles.titleCell}>
            <Skeleton width={30} height={30} />
            <Skeleton width={120} />
          </div>
        ) : (
          <div className={styles.titleCell}>
            <span className={styles.serial}>{row.StateID}</span>
            <span className={styles.categoryTitle}>
              {row.StateName || "-"}
            </span>
          </div>
        ),
    },
    {
      name: "Country",
      selector: (row) => row.CountryName || String(row.CountryID ?? ""),
      sortable: true,
      grow: 1,
      minWidth: "160px",
      cell: (row) =>
        isLoading ? (
          <Skeleton width={100} />
        ) : (
          <span>{row.CountryName || `Country ID: ${row.CountryID ?? "-"}`}</span>
        ),
    },
    {
      name: "Status",
      selector: (row) => Number(row.ActiveStatus),
      sortable: true,
      width: "120px",
      cell: (row) =>
        isLoading ? (
          <Skeleton width={75} height={25} />
        ) : (
          <span
            className={`${styles.statusBadge} ${
              Number(row.ActiveStatus) === 1
                ? styles.active
                : styles.inactive
            }`}
          >
            <span className={styles.statusDot} />
            {Number(row.ActiveStatus) === 1 ? "Active" : "Inactive"}
          </span>
        ),
    },
    ...(pagePermission?.CanWrite === 1
      ? [
          {
            name: "Status As",
            width: "110px",
            ignoreRowClick: true,
            cell: (row) =>
              isLoading ? (
                <Skeleton width={76} height={30} />
              ) : (
                <button
                  type="button"
                  disabled={isUpdatingStatus}
                  className={`${styles.statusAction} ${
                    Number(row.ActiveStatus) === 1
                      ? styles.setInactive
                      : styles.setActive
                  }`}
                  onClick={() => handleStatusChange(row)}
                  aria-label={`Change ${row.StateName} status`}
                >
                  {Number(row.ActiveStatus) === 1 ? "Inactive" : "Active"}
                </button>
              ),
          },
          {
            name: "Action",
            width: "85px",
            ignoreRowClick: true,
            cell: (row) =>
              isLoading ? (
                <Skeleton circle width={25} height={25} />
              ) : (
                <Link
                  href={`/blue-falcon-admin/addupd-state?ID=${row.StateID}`}
                  className={styles.iconButton}
                  aria-label={`Edit ${row.StateName}`}
                  title="Edit state"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M13.198 1.22L3.12 11.298a1 1 0 0 0-.282.555l-.705 4.594a1 1 0 0 0 1.14 1.14l4.595-.705a1 1 0 0 0 .555-.281L18.501 6.523a1 1 0 0 0 0-1.414l-3.89-3.89a1.2 1.2 0 0 0-1.413 0M4.317 15.404l.448-2.924l9.14-9.14l2.475 2.476l-9.14 9.14z"
                      clipRule="evenodd"
                    />
                    <path d="m11.442 5.247l1.06-1.061l3.242 3.24l-1.061 1.061z" />
                  </svg>
                </Link>
              ),
          },
        ]
      : []),
    // ...(pagePermission?.CanDelete === 1
    //   ? [
    //       {
    //         name: "Delete",
    //         width: "85px",
    //         ignoreRowClick: true,
    //         cell: (row) =>
    //           isLoading ? (
    //             <Skeleton circle width={25} height={25} />
    //           ) : (
    //             <button
    //               type="button"
    //               disabled={isDeleting}
    //               onClick={() => handleDelete(row)}
    //               className={`${styles.iconButton} ${styles.deleteButton}`}
    //               aria-label={`Delete ${row.StateName}`}
    //               title="Delete state"
    //             >
    //               <svg
    //                 xmlns="http://www.w3.org/2000/svg"
    //                 width="21"
    //                 height="21"
    //                 viewBox="0 0 24 24"
    //                 fill="currentColor"
    //                 aria-hidden="true"
    //               >
    //                 <path d="M7 21q-.825 0-1.412-.587T5 19V6H4V4h5V3h6v1h5v2h-1v13q0 .825-.587 1.413T17 21H7ZM7 6v13h10V6H7Zm2 11h2V8H9v9Zm4 0h2V8h-2v9Z" />
    //               </svg>
    //             </button>
    //           ),
    //       },
    //     ]
    //   : []),
    
      {
        name: "Created On",
        selector: (row) => row.CreateOn || "",
        sortable: true,
        minWidth: "205px",
        cell: (row) =>
          isLoading ? (
            <Skeleton width={160} height={32} />
          ) : (
            renderDateDetails(row.CreateOn, row.CreateBy)
          ),
      },
      {
        name: "Updated On",
        selector: (row) => row.UpdatedOn || "",
        sortable: true,
        minWidth: "205px",
        cell: (row) =>
          isLoading ? (
            <Skeleton width={160} height={32} />
          ) : row.UpdatedOn ? (
            renderDateDetails(row.UpdatedOn, row.UpdatedBy)
          ) : null,
      },
  ];

  const subHeaderComponent = (
    <div className={styles.toolbar}>
      <div className={styles.filters}>
        <select
          value={selectedOption}
          onChange={(event) => setSelectedOption(event.target.value)}
          className={styles.statusFilter}
          aria-label="Filter states by status"
        >
          <option value="">Select Status</option>
          <option value="1">Active</option>
          <option value="0">Inactive</option>
        </select>
        <select
          value={selectedCountry}
          onChange={(event) => setSelectedCountry(event.target.value)}
          className={styles.statusFilter}
          aria-label="Filter states by country"
        >
          <option value="">All Countries</option>

          {countries.map((country) => (
            <option key={country.CountryID} value={country.CountryID}>
              {country.CountryName}
            </option>
          ))}
        </select>
        <label className={styles.searchBox}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m16 16 4 4" />
          </svg>

          <input
            type="search"
            placeholder="Search state names..."
            value={filterText}
            onChange={(event) => setFilterText(event.target.value)}
            aria-label="Search states"
          />
        </label>
      </div>

      <div className={styles.toolbarActions}>
        {pagePermission?.CanAdd === 1 && (
          <Link
            href="/blue-falcon-admin/addupd-state"
            className={styles.addButton}
          >
            <span aria-hidden="true">+</span> New State
          </Link>
        )}
      </div>
    </div>
  );

  const SkeletonLoader = () => (
    <div style={{ padding: "12px 16px" }}>
      {Array.from({ length: 8 }).map((_, index) => (
        <div
          key={index}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "24px",
            height: "64px",
            borderBottom: "1px solid #edf1f5",
          }}
        >
          <Skeleton width={30} />
          <Skeleton width={130} />
          <Skeleton width={110} />
          <Skeleton width={110} />
          <Skeleton width={160} />
          <Skeleton width={160} />
          <Skeleton width={70} />
        </div>
      ))}
    </div>
  );

  return (
    <main className={styles.page}>
      <section className={styles.panel}>
        <h1 className={styles.pageTitle}>Manage State Data</h1>

        <div className={styles.tableFrame}>
          {isError ? (
            <p className={styles.error}>
              Unable to load states. Please refresh and try again.
            </p>
          ) : (
            <DataTable
              columns={columns}
              data={filteredData}
              keyField="StateID"
              striped
              pagination
              highlightOnHover
              selectableRowsHighlight
              subHeader={subHeaderComponent}
              subHeaderWrap
              customStyles={tableStyles}
              paginationRowsPerPageOptions={[10, 25, 50, 100]}
              paginationPerPage={rowsPerPage}
              onChangeRowsPerPage={handlePerRowsChange}
              progressPending={isLoading}
              progressComponent={<SkeletonLoader />}
              responsive
              noDataComponent="No states found."
            />
          )}

          <span className={styles.resultCount}>
            Total: {filteredData.length}{" "}
            {filteredData.length === 1 ? "State" : "States"}
          </span>
        </div>
      </section>
    </main>
  );
}

const tableStyles = {
  table: {
    style: {
      backgroundColor: "transparent",
    },
  },
  headRow: {
    style: {
      minHeight: "42px",
      backgroundColor: "#f8fafc",
      borderBottom: "1px solid #e8edf3",
    },
  },
  headCells: {
    style: {
      color: "#64748b",
      fontSize: "11px",
      fontWeight: "700",
      letterSpacing: "0.07em",
      textTransform: "uppercase",
      paddingLeft: "16px",
      paddingRight: "16px",
    },
  },
  rows: {
    style: {
      minHeight: "64px",
      color: "#334155",
      fontSize: "13px",
      borderBottom: "1px solid #edf1f5",
      transition: "background-color 150ms ease",
    },
    highlightOnHoverStyle: {
      backgroundColor: "#f8fbff",
      outline: "none",
    },
  },
  cells: {
    style: {
      paddingLeft: "16px",
      paddingRight: "16px",
    },
  },
  subHeader: {
    style: {
      padding: "0 0 12px",
      backgroundColor: "transparent",
    },
  },
  pagination: {
    style: {
      minHeight: "48px",
      color: "#64748b",
      fontSize: "12px",
      borderTop: "1px solid #edf1f5",
    },
  },
};
