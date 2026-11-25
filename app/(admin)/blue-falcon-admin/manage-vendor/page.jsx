"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import DataTable from "react-data-table-component";
import Link from "next/link";
import toast from "react-hot-toast";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

import { useCheckLoginQuery } from "@/store/slices/authAPISlice";
import {
  useDeleteVendorMutation,
  useGetVendorsQuery,
  useUpdateVendorActiveStatusMutation,
} from "@/store/slices/vendorAPISlice";
import { usePagePermission } from "../usePagePermission";
import styles from "../manage-page.module.css";

const PAGINATION_KEY = "manage-vendor-rows-v1";

export default function ManageVendorPage() {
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
  } = useGetVendorsQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });

  const [deleteVendor] = useDeleteVendorMutation();
  const [updateVendorActiveStatus] = useUpdateVendorActiveStatusMutation();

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

  const vendors = Array.isArray(data?.data) ? data.data : [];

  const handlePerRowsChange = (newPerPage) => {
    setRowsPerPage(newPerPage);
    localStorage.setItem(PAGINATION_KEY, String(newPerPage));
  };

  const filteredData = useMemo(() => {
    const searchText = filterText.trim().toLowerCase();

    return vendors.filter((vendor) => {
      const matchesText = [
        vendor.VendorID,
        vendor.VendorCode,
        vendor.VendorName,
        vendor.VendorCompanyName,
        vendor.VendorEmailID,
        vendor.VendorPhoneNo,
        vendor.CreateBy,
        vendor.UpdatedBy,
      ].some((value) => String(value ?? "").toLowerCase().includes(searchText));

      const matchesStatus =
        selectedOption === "" || String(vendor.ActiveStatus) === selectedOption;

      return matchesText && matchesStatus;
    });
  }, [vendors, filterText, selectedOption]);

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
        <span>By {userValue || "-"}</span>
      </div>
    );
  };

  const handleStatusChange = async (vendor) => {
    try {
      const response = await updateVendorActiveStatus({
        VendorID: vendor.VendorID,
        ActiveStatus: Number(vendor.ActiveStatus) === 1 ? 0 : 1,
        UpdatedBy:
          checkData?.user?.FullName ||
          checkData?.user?.UserName ||
          checkData?.user?.Name ||
          "Admin Panel",
      }).unwrap();

      if (response.success) {
        toast.success(response.message);
      }
    } catch (error) {
      toast.error(error?.data?.message || "Failed to update vendor status.");
    }
  };

  const handleDelete = async (VendorID) => {
    if (pagePermission?.CanDelete !== 1) {
      toast.error("You do not have permission to delete vendors.");
      return;
    }

    if (!window.confirm("Are you sure you want to delete this vendor?")) {
      return;
    }

    try {
      const response = await deleteVendor(VendorID).unwrap();

      if (response.success) {
        toast.success(response.message || "Vendor deleted successfully.");
        refetch();
      } else {
        toast.error(response.message || "Error deleting vendor.");
      }
    } catch (error) {
      toast.error(error?.data?.message || "An unexpected error occurred.");
    }
  };

  const columns = [
    {
      name: "Vendor",
      selector: (row) => row.VendorName,
      sortable: true,
      grow: 2,
      minWidth: "240px",
      cell: (row) =>
        isLoading ? (
          <div className={styles.titleCell}>
            <Skeleton width={30} height={30} />
            <Skeleton width={150} />
          </div>
        ) : (
          <div className={styles.titleCell}>
            <span className={styles.serial}>{row.VendorID}</span>
            <div style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
              <span className={styles.categoryTitle}>{row.VendorName || "-"}</span>
              <small style={{ color: "#64748b", fontSize: "11px" }}>
                {row.VendorCompanyName || "-"}
              </small>
            </div>
          </div>
        ),
    },
    {
      name: "Contact",
      selector: (row) => row.VendorEmailID,
      sortable: true,
      width: "200px",
      cell: (row) =>
        isLoading ? (
          <Skeleton width={120} height={38} />
        ) : (
          <div className={styles.dateDetails}>
            <span>{row.VendorEmailID || "-"}</span>
            <span>{row.VendorPhoneNo || "-"}</span>
          </div>
        ),
    },
    {
      name: "Stores",
      selector: (row) => Number(row.TotalStores || 0),
      sortable: true,
      width: "110px",
      cell: (row) =>
        isLoading ? (
          <Skeleton width={60} height={24} />
        ) : (
          <span className={styles.statusBadge} style={{ background: "#eff6ff", color: "#2563eb", borderColor: "#bfdbfe" }}>
            {Number(row.TotalStores || 0)}
          </span>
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
              Number(row.ActiveStatus) === 1 ? styles.active : styles.inactive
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
            cell: (row) =>
              isLoading ? (
                <Skeleton width={76} height={30} />
              ) : (
                <button
                  type="button"
                  className={`${styles.statusAction} ${
                    Number(row.ActiveStatus) === 1 ? styles.setInactive : styles.setActive
                  }`}
                  onClick={() => handleStatusChange(row)}
                  aria-label={`Change ${row.VendorName} status`}
                >
                  {Number(row.ActiveStatus) === 1 ? "Inactive" : "Active"}
                </button>
              ),
          },
        ]
      : []),
    {
      name: "Created",
      selector: (row) => row.CreateOn,
      sortable: true,
      width: "180px",
      cell: (row) =>
        isLoading ? (
          <Skeleton width={130} height={34} />
        ) : (
          renderDateDetails(row.CreateOn, row.CreateBy)
        ),
    },
    ...(pagePermission?.CanWrite === 1
      ? [
          {
            name: "Action",
            width: "90px",
            ignoreRowClick: true,
            cell: (row) =>
              isLoading ? (
                <Skeleton circle width={26} height={26} />
              ) : (
                <div className={styles.actions}>
                  <Link
                    href={`/blue-falcon-admin/addupd-vendor?ID=${row.VendorID}`}
                    className={styles.iconButton}
                    aria-label={`Edit ${row.VendorName}`}
                    title="Edit vendor"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 20h9" />
                      <path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5Z" />
                    </svg>
                  </Link>
                  <button
                    type="button"
                    className={`${styles.iconButton} ${styles.deleteButton}`}
                    aria-label={`Delete ${row.VendorName}`}
                    title="Delete vendor"
                    onClick={() => handleDelete(row.VendorID)}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M3 6h18" />
                      <path d="M8 6V4h8v2" />
                      <path d="M19 6l-1 14H6L5 6" />
                      <path d="M10 11v6M14 11v6" />
                    </svg>
                  </button>
                </div>
              ),
          },
        ]
      : []),
  ];

  return (
    <main className={styles.page}>
      <section className={styles.panel}>
        <h1 className={styles.pageTitle}>Manage Vendors</h1>

        <div className={styles.tableFrame}>
          <div className={styles.toolbar}>
            <div className={styles.filters}>
              <select
                className={styles.statusFilter}
                value={selectedOption}
                onChange={(event) => setSelectedOption(event.target.value)}
                aria-label="Filter by status"
              >
                <option value="">All Status</option>
                <option value="1">Active</option>
                <option value="0">Inactive</option>
              </select>

              <label className={styles.searchBox} htmlFor="vendor-search-box">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="11" cy="11" r="6.5" />
                  <path d="M16 16l5 5" />
                </svg>
                <input
                  id="vendor-search-box"
                  type="search"
                  value={filterText}
                  onChange={(event) => setFilterText(event.target.value)}
                  placeholder="Search vendor..."
                />
              </label>
            </div>

            <div className={styles.toolbarActions}>
              {pagePermission?.CanAdd === 1 && (
                <Link className={styles.addButton} href="/blue-falcon-admin/addupd-vendor">
                  <span>+</span>
                  Add Vendor
                </Link>
              )}
            </div>
          </div>

          {isError && (
            <div className={styles.loadError}>Unable to load vendor records.</div>
          )}

          <DataTable
            columns={columns}
            data={filteredData}
            pagination
            paginationPerPage={rowsPerPage}
            paginationRowsPerPageOptions={[10, 25, 50, 100]}
            onChangeRowsPerPage={handlePerRowsChange}
            paginationDefaultPage={1}
            progressPending={isLoading}
            progressComponent={<Skeleton count={8} height={48} style={{ margin: "8px 0" }} />}
            noDataComponent={<div className={styles.loadError}>No vendors found.</div>}
            persistTableHead
            dense
          />
        </div>
      </section>
    </main>
  );
}
