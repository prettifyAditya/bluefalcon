
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import DataTable from "react-data-table-component";

import { useCheckLoginQuery } from "@/store/slices/authAPISlice";
import {
  useGetAllCitiesQuery,
  useGetCountriesWithCitiesQuery,
  useGetStatesWithCitiesQuery,
  useUpdateCityActiveStatusMutation,
  useDeleteCityMutation,
} from "@/store/slices/cityAPISlice";
import { usePagePermission } from "../usePagePermission";
import styles from "../manage-page.module.css";

export default function ManageCityPage() {
  const router = useRouter();

  const { data: checkData, isSuccess } = useCheckLoginQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });

  const pagePermission = usePagePermission(checkData);

  const { data, isLoading, isError } = useGetAllCitiesQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });

  const { data: countryResponse } = useGetCountriesWithCitiesQuery();

  const [updateCityActiveStatus, { isLoading: isUpdatingStatus }] =
    useUpdateCityActiveStatusMutation();

  const [deleteCity, { isLoading: isDeleting }] = useDeleteCityMutation();

  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [search, setSearch] = useState("");

  const { data: stateResponse } = useGetStatesWithCitiesQuery(
    selectedCountry || undefined
  );

  const cities = Array.isArray(data?.data) ? data.data : [];
  const countries = Array.isArray(countryResponse?.data)
    ? countryResponse.data
    : [];
  const states = Array.isArray(stateResponse?.data) ? stateResponse.data : [];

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

  useEffect(() => {
    setSelectedState("");
  }, [selectedCountry]);

  const filteredCities = useMemo(() => {
    const term = search.trim().toLowerCase();

    return cities.filter((city) => {
      const matchesSearch = [
        city.CityID,
        city.CountryName,
        city.StateName,
        city.CityName,
        city.CityNameUrl,
        city.CreateBy,
        city.UpdatedBy,
      ].some((value) =>
        String(value ?? "").toLowerCase().includes(term)
      );

      const matchesCountry =
        !selectedCountry ||
        String(city.CountryID) === selectedCountry;

      const matchesState =
        !selectedState || String(city.StateID) === selectedState;

      const matchesStatus =
        selectedStatus === "" ||
        String(city.ActiveStatus) === selectedStatus;

      return (
        matchesSearch &&
        matchesCountry &&
        matchesState &&
        matchesStatus
      );
    });
  }, [cities, search, selectedCountry, selectedState, selectedStatus]);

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

  const renderDateDetails = (date, user) =>
    date ? (
      <div className={styles.dateDetails}>
        <span>{formatDateTime(date)}</span>
        <span>By {user || "-"}</span>
      </div>
    ) : null;

  const handleStatusChange = async (city) => {
    if (pagePermission?.CanWrite !== 1) {
      toast.error("You do not have permission to update cities.");
      return;
    }

    const nextStatus = Number(city.ActiveStatus) === 1 ? 0 : 1;

    if (
      !window.confirm(
        `Are you sure you want to ${
          nextStatus ? "activate" : "deactivate"
        } "${city.CityName}"?`
      )
    ) {
      return;
    }

    try {
      const response = await updateCityActiveStatus({
        CityID: city.CityID,
        ActiveStatus: nextStatus,
        UpdatedBy:
          checkData?.user?.FullName ||
          checkData?.user?.UserName ||
          checkData?.user?.Name ||
          "Admin Panel",
      }).unwrap();

      if (response.success) {
        toast.success(response.message || "City status updated.");
      } else {
        toast.error(response.message || "Could not update city status.");
      }
    } catch (error) {
      toast.error(
        error?.data?.message || "Could not update city status."
      );
    }
  };

  const handleDelete = async (city) => {
    if (pagePermission?.CanDelete !== 1) {
      toast.error("You do not have permission to delete cities.");
      return;
    }

    if (!window.confirm(`Delete "${city.CityName}"?`)) return;

    try {
      const response = await deleteCity(city.CityID).unwrap();

      if (response.success) {
        toast.success(response.message || "City deleted successfully.");
      } else {
        toast.error(response.message || "Could not delete city.");
      }
    } catch (error) {
      toast.error(error?.data?.message || "Could not delete city.");
    }
  };

  const columns = [
    {
      name: "CITY",
      selector: (row) => row.CityName || "",
      sortable: true,
      grow: 2,
      minWidth: "180px",
      cell: (row) => (
        <div className={styles.titleCell}>
          <span className={styles.serial}>{row.CityID}</span>
          <span className={styles.categoryTitle}>{row.CityName || "-"}</span>
        </div>
      ),
    },
    {
      name: "STATE",
      selector: (row) => row.StateName || "",
      sortable: true,
      minWidth: "150px",
    },
    {
      name: "COUNTRY",
      selector: (row) => row.CountryName || "",
      sortable: true,
      minWidth: "140px",
    },
    {
      name: "STATUS",
      selector: (row) => Number(row.ActiveStatus),
      sortable: true,
      width: "120px",
      cell: (row) => (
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
            name: "STATUS AS",
            width: "110px",
            ignoreRowClick: true,
            cell: (row) => (
              <button
                type="button"
                disabled={isUpdatingStatus}
                className={`${styles.statusAction} ${
                  Number(row.ActiveStatus) === 1
                    ? styles.setInactive
                    : styles.setActive
                }`}
                onClick={() => handleStatusChange(row)}
              >
                {Number(row.ActiveStatus) === 1 ? "Inactive" : "Active"}
              </button>
            ),
          },
          {
            name: "ACTION",
            width: "80px",
            ignoreRowClick: true,
            cell: (row) => (
              <Link
                href={`/blue-falcon-admin/addupd-city?ID=${row.CityID}`}
                className={styles.iconButton}
                title="Edit city"
                aria-label={`Edit ${row.CityName}`}
              >
                ✎
              </Link>
            ),
          },
        ]
      : []),
    // ...(pagePermission?.CanDelete === 1
    //   ? [
    //       {
    //         name: "DELETE",
    //         width: "85px",
    //         ignoreRowClick: true,
    //         cell: (row) => (
    //           <button
    //             type="button"
    //             disabled={isDeleting}
    //             className={`${styles.iconButton} ${styles.deleteButton}`}
    //             onClick={() => handleDelete(row)}
    //             aria-label={`Delete ${row.CityName}`}
    //           >
    //             🗑
    //           </button>
    //         ),
    //       },
    //     ]
    //   : []),
    {
      name: "CREATED ON",
      selector: (row) => row.CreateOn || "",
      sortable: true,
      minWidth: "205px",
      cell: (row) => renderDateDetails(row.CreateOn, row.CreateBy),
    },
    {
      name: "UPDATED ON",
      selector: (row) => row.UpdatedOn || "",
      sortable: true,
      minWidth: "205px",
      cell: (row) => renderDateDetails(row.UpdatedOn, row.UpdatedBy),
    },
  ];

  const subHeaderComponent = (
    <div className={styles.toolbar}>
      <div className={styles.filters}>
        <select
          value={selectedCountry}
          onChange={(event) => setSelectedCountry(event.target.value)}
          className={styles.statusFilter}
          aria-label="Filter cities by country"
        >
          <option value="">All Countries</option>
          {countries.map((country) => (
            <option key={country.CountryID} value={country.CountryID}>
              {country.CountryName}
            </option>
          ))}
        </select>

        <select
          value={selectedState}
          onChange={(event) => setSelectedState(event.target.value)}
          className={styles.statusFilter}
          aria-label="Filter cities by state"
          disabled={!selectedCountry}
        >
          <option value="">All States</option>
          {states.map((state) => (
            <option key={state.StateID} value={state.StateID}>
              {state.StateName}
            </option>
          ))}
        </select>

        <select
          value={selectedStatus}
          onChange={(event) => setSelectedStatus(event.target.value)}
          className={styles.statusFilter}
          aria-label="Filter cities by status"
        >
          <option value="">Select Status</option>
          <option value="1">Active</option>
          <option value="0">Inactive</option>
        </select>

        <label className={styles.searchBox}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m16 16 4 4" />
          </svg>
          <input
            type="search"
            placeholder="Search city names..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Search cities"
          />
        </label>
      </div>

      <div className={styles.toolbarActions}>
        {pagePermission?.CanAdd === 1 && (
          <Link
            href="/blue-falcon-admin/addupd-city"
            className={styles.addButton}
          >
            <span aria-hidden="true">+</span> New City
          </Link>
        )}
      </div>
    </div>
  );

  return (
    <main className={styles.page}>
      <section className={styles.panel}>
        <h1 className={styles.pageTitle}>Manage City Data</h1>

        <div className={styles.tableFrame}>
          {isError ? (
            <p className={styles.error}>
              Unable to load cities. Please refresh and try again.
            </p>
          ) : (
            <DataTable
              columns={columns}
              data={filteredCities}
              keyField="CityID"
              striped
              pagination
              paginationRowsPerPageOptions={[ 25, 50, 75, 100]}
              highlightOnHover
              responsive
              subHeader={subHeaderComponent}
              subHeaderComponent
              progressPending={isLoading}
              noDataComponent="No cities found."
              customStyles={{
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
                    fontWeight: 700,
                    letterSpacing: "0.07em",
                    textTransform: "uppercase",
                  },
                },
                rows: {
                  style: {
                    minHeight: "64px",
                    fontSize: "13px",
                    borderBottom: "1px solid #edf1f5",
                  },
                  highlightOnHoverStyle: {
                    backgroundColor: "#f8fbff",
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
                    fontSize: "12px",
                    color: "#64748b",
                  },
                },
              }}
            />
          )}

          <span className={styles.resultCount}>
            Total: {filteredCities.length}{" "}
            {filteredCities.length === 1 ? "City" : "Cities"}
          </span>
        </div>
      </section>
    </main>
  );
}
