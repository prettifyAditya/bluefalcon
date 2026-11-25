
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import DataTable from "react-data-table-component";

import { useCheckLoginQuery } from "@/store/slices/authAPISlice";
import {
  useGetBlogsQuery,
  useDeleteBlogMutation,
  useUpdateBlogActiveStatusMutation,
  useUpdateBlogDisplayOrdersMutation,
} from "@/store/slices/blogAPISlice";

import { usePagePermission } from "../usePagePermission";
import styles from "../manage-page.module.css";

const formatDate = (value) => {
  if (!value) return "-";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "-";

  return date.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

export default function ManageBlogPage() {
  const router = useRouter();

  const { data: checkData, isSuccess } = useCheckLoginQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });

  const pagePermission = usePagePermission(checkData);

  const { data, isLoading, isError } = useGetBlogsQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });

  const [deleteBlog, { isLoading: isDeleting }] =
    useDeleteBlogMutation();

  const [updateStatus] = useUpdateBlogActiveStatusMutation();

  const [
    updateBlogDisplayOrders,
    { isLoading: isUpdatingOrder },
  ] = useUpdateBlogDisplayOrdersMutation();

  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");

  // Display order state
  const [displayOrders, setDisplayOrders] = useState({});

  useEffect(() => {
    if (isSuccess && !checkData?.loggedIn) {
      router.push("/blue-falcon-admin/login");
    }
  }, [isSuccess, checkData?.loggedIn, router]);

  useEffect(() => {
    if (checkData?.loggedIn && pagePermission.CanRead !== 1) {
      toast.error("You do not have permission to view this page.");
      router.push("/blue-falcon-admin/dashboard");
    }
  }, [checkData, pagePermission, router]);

  const blogs = Array.isArray(data?.data) ? data.data : [];

  // Load display order from API
  useEffect(() => {
    if (Array.isArray(data?.data)) {
      const orders = {};

      data.data.forEach((blog) => {
        orders[blog.BlogID] = String(blog.DisplayOrder ?? "");
      });

      setDisplayOrders(orders);
    }
  }, [data]);

  // Display order change
  const handleDisplayOrderChange = (BlogID, value) => {
    setDisplayOrders((previous) => ({
      ...previous,
      [BlogID]: value,
    }));
  };

  // Update all display orders
  const handleUpdateDisplayOrders = async () => {
    if (pagePermission.CanWrite !== 1) {
      toast.error("You do not have permission to update display order.");
      return;
    }

    if (!blogs.length) {
      toast.error("No blogs available.");
      return;
    }

    const updatedBlogs = blogs.map((blog) => ({
      BlogID: Number(blog.BlogID),
      DisplayOrder: Number(displayOrders[blog.BlogID]),
    }));

    // Validate empty and invalid values
    const hasInvalidOrder = updatedBlogs.some(
      (item) =>
        !Number.isInteger(item.DisplayOrder) ||
        item.DisplayOrder <= 0
    );

    if (hasInvalidOrder) {
      toast.error("Please enter a valid display order for every blog.");
      return;
    }

    // Validate duplicate display order
    const uniqueOrders = new Set(
      updatedBlogs.map((item) => item.DisplayOrder)
    );

    if (uniqueOrders.size !== updatedBlogs.length) {
      toast.error("Display order cannot be duplicated.");
      return;
    }

    const userName =
      checkData?.user?.FullName ||
      checkData?.user?.UserName ||
      checkData?.user?.Name ||
      "Admin Panel";

    try {
      const response = await updateBlogDisplayOrders({
        Blogs: updatedBlogs,
        UpdatedBy: userName,
      }).unwrap();

      if (response.success) {
        toast.success(
          response.message ||
          "Blog display orders updated successfully."
        );
      } else {
        toast.error(
          response.message || "Could not update display orders."
        );
      }
    } catch (error) {
      toast.error(
        error?.data?.message || "Could not update display orders."
      );
    }
  };

  // Search and status filtering
  const filteredBlogs = useMemo(() => {
    const term = search.trim().toLowerCase();

    return blogs.filter((blog) => {
      const matchesSearch =
        !term ||
        [
          blog.BlogID,
          blog.BlogName,
          blog.BlogNameURL,
          blog.SmallDescription,
          blog.DisplayOrder,
        ].some((value) =>
          String(value ?? "").toLowerCase().includes(term)
        );

      const matchesStatus =
        selectedStatus === "" ||
        Number(blog.ActiveStatus) === Number(selectedStatus);

      return matchesSearch && matchesStatus;
    });
  }, [blogs, search, selectedStatus]);

  // Delete blog
  const handleDelete = async (blog) => {
    if (pagePermission.CanDelete !== 1) {
      toast.error("You do not have permission to delete blogs.");
      return;
    }

    if (!window.confirm(`Delete "${blog.BlogName}"?`)) return;

    try {
      const response = await deleteBlog(blog.BlogID).unwrap();

      if (response.success) {
        toast.success(response.message || "Blog deleted successfully.");
      } else {
        toast.error(response.message || "Could not delete blog.");
      }
    } catch (error) {
      toast.error(error?.data?.message || "Could not delete blog.");
    }
  };

  // Update active status
  const handleStatusChange = async (blog) => {
    if (pagePermission.CanWrite !== 1) {
      toast.error("You do not have permission to update blog status.");
      return;
    }

    const nextStatus = Number(blog.ActiveStatus) === 1 ? 0 : 1;

    try {
      const response = await updateStatus({
        BlogID: blog.BlogID,
        ActiveStatus: nextStatus,
        UpdatedBy:
          checkData?.user?.FullName ||
          checkData?.user?.UserName ||
          checkData?.user?.Name ||
          "Admin Panel",
      }).unwrap();

      if (response.success) {
        toast.success(response.message || "Status updated successfully.");
      } else {
        toast.error(response.message || "Could not update status.");
      }
    } catch (error) {
      toast.error(error?.data?.message || "Could not update status.");
    }
  };

  // DataTable columns
  const columns = [
  {
    name: "Blog",
    selector: (row) => row.BlogName || "",
    sortable: true,
    grow: 2,
    minWidth: "260px",
    cell: (row) => (
      <div className={styles.titleCell}>
        <span className={styles.serial}>{row.BlogID}</span>

        {row.BlogImage ? (
          <img
            className={styles.thumbnail}
            src={`/OnlineImages/BlogImages/${row.BlogImage}`}
            alt={row.BlogName}
          />
        ) : null}

        <div style={{ minWidth: 0 }}>
          <div className={styles.blogTitle}>{row.BlogName}</div>
          <div style={{ fontSize: 11, color: "#64748b" }}>
            {row.BlogNameURL}
          </div>
        </div>
      </div>
    ),
  },
  {
    name: "Display Order",
    selector: (row) => Number(displayOrders[row.BlogID]),
    sortable: true,
    width: "140px",
    cell: (row) => (
      <input
        type="number"
        min="1"
        step="1"
        className={styles.orderInput}
        value={displayOrders[row.BlogID] ?? ""}
        onChange={(e) =>
          handleDisplayOrderChange(row.BlogID, e.target.value)
        }
        width="100px"
        disabled={pagePermission.CanWrite !== 1 || isUpdatingOrder}
      />
    ),
  },
  {
    name: "Posted Date",
    selector: (row) => row.PostedDate || "",
    cell: (row) => formatDate(row.PostedDate),
    sortable: true,
    minWidth: "175px",
  },
  {
    name: "Status",
    selector: (row) => Number(row.ActiveStatus),
    sortable: true,
    width: "120px",
    cell: (row) => (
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
  ...(pagePermission.CanWrite === 1
    ? [
        {
          name: "Status As",
          width: "110px",
          ignoreRowClick: true,
          cell: (row) => (
            <button
              type="button"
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
      ]
    : []),
  {
    name: "Created On",
    selector: (row) => row.CreateOn || "",
    sortable: true,
    minWidth: "205px",
    cell: (row) => (
      <div className={styles.dateDetails}>
        <span>{formatDate(row.CreateOn)}</span>
        <span> By {row.CreateBy || "-"}</span>
      </div>
    ),
  },
  {
    name: "Updated On",
    selector: (row) => row.UpdatedOn || "",
    sortable: true,
    minWidth: "205px",
    cell: (row) =>
      row.UpdatedOn ? (
        <div className={styles.dateDetails}>
          <span>{formatDate(row.UpdatedOn)}</span>
          <span> By {row.UpdatedBy || "-"}</span>
        </div>
      ) : null,
  },
  {
    name: "Actions",
    width: "120px",
    ignoreRowClick: true,
    cell: (row) => (
      <div className={styles.actions}>
        {pagePermission.CanWrite === 1 && (
          <Link
            href={`/blue-falcon-admin/addup-blog?ID=${row.BlogID}`}
            className={styles.iconButton}
            aria-label={`Edit ${row.BlogName}`}
            title="Edit blog"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M13.198 1.22L3.12 11.298a1 1 0 0 0-.282.555l-.705 4.594a1 1 0 0 0 1.14 1.14l4.595-.705a1 1 0 0 0 .555-.281L18.501 6.523a1 1 0 0 0 0-1.414l-3.89-3.89a1.2 1.2 0 0 0-1.413 0M4.317 15.404l.448-2.924l9.14-9.14l2.475 2.476l-9.14 9.14z" clipRule="evenodd" />
              <path d="m11.442 5.247l1.06-1.061l3.242 3.24l-1.061 1.061z" />
            </svg>
          </Link>
        )}

        {pagePermission.CanDelete === 1 && (
          <button
            type="button"
            disabled={isDeleting}
            onClick={() => handleDelete(row)}
            className={`${styles.iconButton} ${styles.deleteButton}`}
            aria-label={`Delete ${row.BlogName}`}
            title="Delete blog"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M7 21q-.825 0-1.412-.587T5 19V6H4V4h5V3h6v1h5v2h-1v13q0 .825-.587 1.413T17 21H7ZM7 6v13h10V6H7Zm2 11h2V8H9v9Zm4 0h2V8h-2v9Z" />
            </svg>
          </button>
        )}
      </div>
    ),
  },
  ];

  const subHeaderComponent = (
    <div className={styles.toolbar}>
      <div className={styles.filters}>
        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          className={styles.statusFilter}
          aria-label="Filter blogs by status"
        >
          <option value="">All Statuses</option>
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
            placeholder="Search blogs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search blogs"
          />
        </label>
      </div>

      <div className={styles.toolbarActions}>
        {pagePermission.CanWrite === 1 && (
          <button
            type="button"
            className={styles.orderButton}
            onClick={handleUpdateDisplayOrders}
            disabled={isUpdatingOrder || isLoading || blogs.length === 0}
          >
            {isUpdatingOrder ? "Updating..." : "Update Display Order"}
          </button>
        )}

        {pagePermission.CanAdd === 1 && (
          <Link href="/blue-falcon-admin/addup-blog" className={styles.addButton}>
            <span aria-hidden="true">+</span> New Blog
          </Link>
        )}
      </div>
    </div>
  );

  return (
  <main className={styles.page}>
    <section className={styles.panel}>
      <h1 className={styles.pageTitle}>Manage Blogs</h1>

      <div className={styles.tableFrame}>
        {isError ? (
          <p className={styles.error}>
            Unable to load blogs. Please refresh and try again.
          </p>
        ) : (
          <DataTable
            columns={columns}
            data={filteredBlogs}
            keyField="BlogID"
            striped
            pagination
            highlightOnHover
            subHeader
            subHeaderComponent={subHeaderComponent}
            subHeaderWrap
            customStyles={tableStyles}
            paginationRowsPerPageOptions={[10, 25, 50]}
            progressPending={isLoading}
            responsive
            noDataComponent="No blogs found."
          />
        )}

        <span className={styles.resultCount}>
          Total: {filteredBlogs.length}{" "}
          {filteredBlogs.length === 1 ? "Blog" : "Blogs"}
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
