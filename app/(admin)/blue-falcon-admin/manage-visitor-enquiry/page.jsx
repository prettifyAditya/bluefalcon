
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import DataTable from "react-data-table-component";
import toast from "react-hot-toast";

import { useCheckLoginQuery } from "@/store/slices/authAPISlice";
import {
  useGetAllLeadsQuery,
  useDeleteEnquiryMutation,
  useUpdateLeadStatusMutation,
} from "@/store/slices/contactUsAPISlice";

import ServiceSkeleton from "@/components/backendcomponents/listskeleton";
import styles from "./page.module.css";

// =====================================================
// CONSTANTS
// =====================================================

const PAGE_STORAGE_KEY = "current_page_name";
const PAGINATION_PREFIX = "pagination_";

const DEFAULT_ROWS_PER_PAGE = 10;
const ROWS_PER_PAGE_OPTIONS = [10, 30, 50, 100];

const REMARK_MAX_LENGTH = 4000;
const LOGIN_ROUTE = "/blue-falcon-admin/login";

// Default statuses.
// Any additional statuses returned by API are also supported.
const DEFAULT_LEAD_STATUSES = ["New", "Open", "Closed", "Fake"];

// These statuses cannot be changed.
const LOCKED_STATUSES = ["Closed", "Fake"];

const STATUS_COLORS = {
  New: "#64748b",
  Open: "#ff8a00",
  Closed: "#79bf62",
  Fake: "#ff3b22",
};

// =====================================================
// HELPERS
// =====================================================

const isBrowser = () => typeof window !== "undefined";

const getStorageKey = (pathname) => {
  const match = pathname.match(
    /\/blue-falcon-admin\/(manage-[^/]+|addupd-[^/]+)/
  );

  if (!match) return null;

  return `${PAGINATION_PREFIX}${match[1].replace(
    "addupd-",
    "manage-"
  )}`;
};

const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

const toHtml = (value) =>
  escapeHtml(value).replace(/\n/g, "<br/>");

const formatDateTime = (date = new Date()) => {
  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

const getLeadStatus = (lead) => {
  return String(lead?.LeadStatus || "New").trim() || "New";
};

const normalizeStatus = (status) =>
  String(status || "").trim();

const buildRemarkHtml = ({ status, remark, adminName }) => {
  return (
    `<hr />Status:${toHtml(status)}` +
    `<br/>Reply:${toHtml(remark)}` +
    `<br/>Reply BY:${escapeHtml(adminName)}` +
    ` On ${formatDateTime()}`
  );
};

const resolveAdminName = (checkData) => {
  return (
    checkData?.adminName ||
    checkData?.user?.name ||
    checkData?.user?.FullName ||
    checkData?.user?.UserName ||
    checkData?.name ||
    "Admin"
  );
};

const matchesSearch = (item, searchText) => {
  if (!searchText) return true;

  return [
    item?.FullName,
    item?.EmailID,
    item?.PhoneNo,
    item?.EnquiryType,
    item?.EnquiryFor,
    item?.Message,
    item?.EnquiryStatus,
  ].some((field) =>
    String(field ?? "").toLowerCase().includes(searchText)
  );
};

const getApiErrorMessage = (error) => {
  if (error?.data?.message) return error.data.message;
  if (error?.data?.error) return error.data.error;
  if (error?.error) return error.error;

  if (error?.status === 404) {
    return "API endpoint not found. Please check your API route.";
  }

  if (error?.status === 400) {
    return "Invalid request. Please check the submitted data.";
  }

  if (error?.status === 500) {
    return "Server error while updating lead status.";
  }

  return "Could not update lead status.";
};

// =====================================================
// PAGINATION HOOK
// =====================================================

function useRowsPerPage() {
  const [rowsPerPage, setRowsPerPage] = useState(
    DEFAULT_ROWS_PER_PAGE
  );

  useEffect(() => {
    if (!isBrowser()) return;

    const storageKey = getStorageKey(window.location.pathname);

    if (!storageKey) return;

    const stored = localStorage.getItem(storageKey);

    if (stored) {
      const value = Number(stored);

      if (ROWS_PER_PAGE_OPTIONS.includes(value)) {
        setRowsPerPage(value);
      }
    }

    localStorage.setItem(PAGE_STORAGE_KEY, storageKey);
  }, []);

  const handlePerRowsChange = useCallback((newPerPage) => {
    setRowsPerPage(newPerPage);

    if (!isBrowser()) return;

    const storageKey = getStorageKey(window.location.pathname);

    if (storageKey) {
      localStorage.setItem(storageKey, String(newPerPage));
    }
  }, []);

  return [rowsPerPage, handlePerRowsChange];
}

// =====================================================
// ESCAPE KEY HOOK
// =====================================================

function useEscapeKey(isActive, onEscape) {
  useEffect(() => {
    if (!isActive) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onEscape();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isActive, onEscape]);
}

// =====================================================
// SKELETON
// =====================================================

const SkeletonLoader = () => (
  <div>
    {Array.from({ length: 10 }, (_, index) => (
      <ServiceSkeleton key={index} />
    ))}
  </div>
);

// =====================================================
// COMMON MODAL
// =====================================================

function Modal({ labelId, closeLabel, onClose, children }) {
  return (
    <div
      className={styles.modalOverlay}
      onClick={onClose}
      role="presentation"
    >
      <section
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelId}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className={styles.closeButton}
          onClick={onClose}
          aria-label={closeLabel}
        >
          &times;
        </button>

        {children}
      </section>
    </div>
  );
}

// =====================================================
// ENQUIRY DETAILS MODAL
// =====================================================

function EnquiryDetailsModal({ enquiry, onClose }) {
  return (
    <Modal
      labelId="enquiry-modal-title"
      closeLabel="Close enquiry details"
      onClose={onClose}
    >
      <span className={styles.modalEyebrow}>
        Visitor enquiry
      </span>

      <h2 className={styles.modalTitle} id="enquiry-modal-title">
        {enquiry.EnquiryType || "Enquiry details"}
      </h2>

      <p className={styles.modalDate}>
        Received {enquiry.PostedDate || "date unavailable"}
      </p>

      <dl className={styles.details}>
        <div>
          <dt>Name</dt>
          <dd>{enquiry.FullName || "N/A"}</dd>
        </div>

        <div>
          <dt>Email</dt>
          <dd>{enquiry.EmailID || "N/A"}</dd>
        </div>        
        
        <div>
          <dt>Phone</dt>
          <dd>{enquiry.PhoneNo || "N/A"}</dd>
        </div>
        <div>
          <dt>Name</dt>
          <dd>{enquiry.CompanyName || "N/A"}</dd>
        </div>
        <div>
          <dt>Model No.</dt>
          <dd>{enquiry.EquipmentModel || "-"}</dd>
        </div>
        <div>
          <dt>Make</dt>
          <dd>{enquiry.EquipmentMake || "--"}</dd>
        </div>
        <div className={styles.messageDetail}>
          <dt>Message</dt>
          <dd>{enquiry.Message || "N/A"}</dd>
        </div>

        <div>
          <dt>Enquiry Type</dt>
          <dd>{enquiry.EnquiryType || "N/A"}</dd>
        </div>

        <div>
          <dt>Page URL</dt>
          <dd>{enquiry.PageName || "N/A"}</dd>
        </div>

        {enquiry.LeadReply && (
          <div className={styles.messageDetail}>
            <dt>Remarks</dt>
            <dd
              dangerouslySetInnerHTML={{
                __html: enquiry.LeadReply,
              }}
            />
          </div>
        )}
      </dl>
    </Modal>
  );
}

// =====================================================
// REMARK MODAL
// =====================================================

function RemarkModal({
  statusChange,
  remarkText,
  onRemarkChange,
  onClose,
  onSubmit,
  isSaving,
}) {
  const { row, newStatus } = statusChange;

  return (
    <Modal
      labelId="remark-modal-title"
      closeLabel="Close remark popup"
      onClose={onClose}
    >
      <span className={styles.modalEyebrow}>
        Update lead status
      </span>

      <h2 className={styles.modalTitle} id="remark-modal-title">
        {getLeadStatus(row)} &rarr; {newStatus}
      </h2>

      <p className={styles.modalDate}>
        {row.FullName || "Enquiry"} &middot; Please add a remark
        to continue
      </p>

      <label className={styles.remarkField}>
        <span className={styles.remarkLabel}>
          Remark *
        </span>

        <textarea
          className={styles.remarkTextarea}
          rows={5}
          maxLength={REMARK_MAX_LENGTH}
          autoFocus
          placeholder="Write your remark..."
          value={remarkText}
          onChange={(event) =>
            onRemarkChange(event.target.value)
          }
        />

        <div className={styles.remarkCount}>
          {remarkText.length} / {REMARK_MAX_LENGTH}
        </div>
      </label>

      <div className={styles.remarkActions}>
        <button
          type="button"
          className={styles.remarkCancel}
          onClick={onClose}
          disabled={isSaving}
        >
          Cancel
        </button>

        <button
          type="button"
          className={styles.remarkSave}
          onClick={onSubmit}
          disabled={isSaving || !remarkText.trim()}
        >
          {isSaving ? "Saving..." : "Save"}
        </button>
      </div>
    </Modal>
  );
}

// =====================================================
// DYNAMIC STATUS SUMMARY
// =====================================================

function StatusSummary({
  total,
  counts,
  statuses,
  activeStatus,
  onSelect,
}) {
  return (
    <div
      className={styles.statusSummary}
      aria-label="Enquiry totals by lead status"
    >
      <button
        type="button"
        className={`${styles.statusSummaryButton} ${
          styles.statusSummaryTotal
        } ${!activeStatus ? styles.statusSummaryActive : ""}`}
        onClick={() => onSelect("")}
        aria-pressed={!activeStatus}
      >
        Total Enquiry <strong>{total}</strong>
      </button>

      {statuses.map((status) => (
        <button
          type="button"
          key={status}
          className={`${
            styles.statusSummaryButton
          } ${
            styles[`statusSummary${status.replace(/\s/g, "")}`] || ""
          } ${
            activeStatus === status
              ? styles.statusSummaryActive
              : ""
          }`}
          onClick={() =>
            onSelect(activeStatus === status ? "" : status)
          }
          aria-pressed={activeStatus === status}
          style={{
            borderColor: STATUS_COLORS[status] || "#64748b",
          }}
        >
          {status} <strong>{counts[status] || 0}</strong>
        </button>
      ))}
    </div>
  );
}

// =====================================================
// PAGE HEADING
// =====================================================

function PageHeading() {
  return (
    <div className={styles.heading}>
      <div className={styles.headingIcon} aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none">
          <path
            d="M4 5.75h16a1.25 1.25 0 0 1 1.25 1.25v10A1.25 1.25 0 0 1 20 18.25H4A1.25 1.25 0 0 1 2.75 17V7A1.25 1.25 0 0 1 4 5.75Z"
            stroke="currentColor"
            strokeWidth="1.6"
          />

          <path
            d="m3.5 7 8.5 6 8.5-6"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div>
        <h1 className={styles.title}>
          Manage Visitor Enquiry
        </h1>

        <p className={styles.subtitle}>
          Review and manage messages submitted by your visitors.
        </p>
      </div>
    </div>
  );
}

// =====================================================
// MAIN PAGE
// =====================================================

export default function ManageVisitorEnquiry() {
  const router = useRouter();

  // Authentication
  const {
    data: checkData,
    isSuccess,
    isError: authError,
  } = useCheckLoginQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });

  // Enquiry API
  const {
    data: leadResponse,
    isLoading,
    isError: leadsError,
    error: leadsErrorData,
    refetch,
  } = useGetAllLeadsQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });

  const [deleteEnquiry, { isLoading: isDeleting }] =
    useDeleteEnquiryMutation();

  const [
    updateLeadStatus,
    { isLoading: isUpdatingLeadStatus },
  ] = useUpdateLeadStatusMutation();

  const [rowsPerPage, handlePerRowsChange] =
    useRowsPerPage();

  // Filters
  const [filterText, setFilterText] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [leadStatusFilter, setLeadStatusFilter] = useState("");

  // Modals
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [statusChange, setStatusChange] = useState(null);
  const [remarkText, setRemarkText] = useState("");

  const adminName = resolveAdminName(checkData);

  // Normalize API response.
  const leadData = useMemo(() => {
    if (Array.isArray(leadResponse)) {
      return leadResponse;
    }

    if (Array.isArray(leadResponse?.data)) {
      return leadResponse.data;
    }

    return [];
  }, [leadResponse]);

  // ===================================================
  // AUTH CHECK
  // ===================================================

  useEffect(() => {
    if (
      (isSuccess && !checkData?.loggedIn) ||
      authError
    ) {
      router.push(LOGIN_ROUTE);
    }
  }, [isSuccess, authError, checkData, router]);

  // ===================================================
  // MODAL HANDLERS
  // ===================================================

  const closeDetailsPopup = useCallback(() => {
    setSelectedEnquiry(null);
  }, []);

  const closeRemarkPopup = useCallback(() => {
    if (isUpdatingLeadStatus) return;

    setStatusChange(null);
    setRemarkText("");
  }, [isUpdatingLeadStatus]);

  useEscapeKey(
    Boolean(selectedEnquiry || statusChange),
    statusChange ? closeRemarkPopup : closeDetailsPopup
  );

  // ===================================================
  // DYNAMIC LEAD STATUSES
  // ===================================================

  const leadStatuses = useMemo(() => {
    const apiStatuses = leadData
      .map((lead) => getLeadStatus(lead))
      .filter(Boolean);

    const uniqueStatuses = new Set([
      ...DEFAULT_LEAD_STATUSES,
      ...apiStatuses,
    ]);

    const orderedDefaults = DEFAULT_LEAD_STATUSES.filter(
      (status) => uniqueStatuses.has(status)
    );

    const additionalStatuses = [...uniqueStatuses]
      .filter(
        (status) => !DEFAULT_LEAD_STATUSES.includes(status)
      )
      .sort((a, b) => a.localeCompare(b));

    return [...orderedDefaults, ...additionalStatuses];
  }, [leadData]);

  // ===================================================
  // STATUS CHANGE
  // ===================================================

  const handleLeadStatusSelect = (row, newStatus) => {
    const currentStatus = getLeadStatus(row);
    const selectedStatus = normalizeStatus(newStatus);

    if (LOCKED_STATUSES.includes(currentStatus)) {
      toast.error(`${currentStatus} leads cannot be changed.`);
      return;
    }

    if (!selectedStatus || selectedStatus === currentStatus) {
      return;
    }

    setRemarkText("");

    setStatusChange({
      row,
      newStatus: selectedStatus,
    });
  };

  // ===================================================
  // SAVE STATUS WITH REMARK
  // ===================================================

  const handleRemarkSubmit = async () => {
    if (!statusChange || isUpdatingLeadStatus) return;

    const { row, newStatus } = statusChange;

    if (!row?.ContactID) {
      toast.error("Contact ID is missing.");
      console.error("Invalid enquiry row:", row);
      return;
    }

    if (LOCKED_STATUSES.includes(getLeadStatus(row))) {
      toast.error("This lead cannot be changed.");
      closeRemarkPopup();
      return;
    }

    const cleanRemark = remarkText.trim();

    if (!cleanRemark) {
      toast.error("Please enter a remark.");
      return;
    }

    if (cleanRemark.length > REMARK_MAX_LENGTH) {
      toast.error("Remark cannot exceed 4000 characters.");
      return;
    }

    const payload = {
      ContactID: Number(row.ContactID),
      LeadStatus: newStatus,
      Remark: buildRemarkHtml({
        status: newStatus,
        remark: cleanRemark,
        adminName,
      }),
    };

    console.log("Update Lead Status Payload:", payload);

    try {
      const result = await updateLeadStatus(payload).unwrap();

      if (result?.success === false) {
        toast.error(
          result.message || "Could not update lead status."
        );
        return;
      }

      toast.success(
        result?.message || "Lead status updated successfully."
      );

      setStatusChange(null);
      setRemarkText("");

      await refetch();
    } catch (error) {
      console.error("Update Lead Status Error:", error);
      console.error("API Response:", error?.data);
      console.error("HTTP Status:", error?.status);

      toast.error(getApiErrorMessage(error));
    }
  };

  // ===================================================
  // DELETE ENQUIRY
  // ===================================================

  const handleDelete = async (ContactID) => {
    if (isDeleting) return;

    if (!window.confirm("Are you sure you want to delete this enquiry?")) {
      return;
    }

    try {
      const response = await deleteEnquiry(ContactID).unwrap();

      if (response?.success) {
        toast.success(
          response.message ||
            "Visitor Enquiry deleted successfully."
        );

        await refetch();
      } else {
        toast.error(
          response?.message || "Error deleting enquiry."
        );
      }
    } catch (error) {
      console.error("Delete Enquiry Error:", error);

      toast.error(
        error?.data?.message ||
          "Could not delete visitor enquiry."
      );
    }
  };

  // ===================================================
  // STATUS COUNTS
  // ===================================================

  const leadStatusCounts = useMemo(() => {
    return leadStatuses.reduce((counts, status) => {
      counts[status] = leadData.filter(
        (lead) => getLeadStatus(lead) === status
      ).length;

      return counts;
    }, {});
  }, [leadData, leadStatuses]);

  // ===================================================
  // DYNAMIC ENQUIRY TYPES
  // ===================================================

  const enquiryTypes = useMemo(() => {
    return [
      ...new Set(
        leadData
          .map((item) => item.EnquiryType)
          .filter(Boolean)
      ),
    ].sort((a, b) => a.localeCompare(b));
  }, [leadData]);

  // ===================================================
  // SEARCH AND FILTER
  // ===================================================

  const filteredData = useMemo(() => {
    const searchText = filterText.trim().toLowerCase();

    return leadData.filter((item) => {
      const matchesType =
        !typeFilter || item.EnquiryType === typeFilter;

      const matchesStatus =
        !leadStatusFilter ||
        getLeadStatus(item) === leadStatusFilter;

      return (
        matchesSearch(item, searchText) &&
        matchesType &&
        matchesStatus
      );
    });
  }, [
    leadData,
    filterText,
    typeFilter,
    leadStatusFilter,
  ]);

  // ===================================================
  // TABLE COLUMNS
  // ===================================================

  const columns = [
    {
      name: "S.No.",
      sortable: true,
      selector: (row) => row.SerialNo,
      cell: (row) => (
        <span className={styles.serial}>
          {row.SerialNo}
        </span>
      ),
      width: "100px",
    },
    {
      name: "Name",
      selector: (row) => row.FullName,
      sortable: true,
      width: "190px",
    },
    {
      name: "Phone",
      selector: (row) => row.PhoneNo,
      sortable: true,
      width: "130px",
    },
    {
      name: "Email",
      selector: (row) => row.EmailID,
      sortable: true,
      width: "250px",
    },
    {
      name: "Company",
      selector: (row) => row.CompanyName,
      sortable: true,
      width: "250px",
    },
    {
      name: "Enquiry Type",
      selector: (row) => row.EnquiryType,
      sortable: true,
      width: "190px",
    },
    {
      name: "Message",
      cell: (row) => (
        <button
          type="button"
          onClick={() => setSelectedEnquiry(row)}
          className={styles.messageButton}
          aria-label={`Show enquiry from ${row.FullName}`}
        >
          Show
        </button>
      ),
      width: "100px",
    },
    {
      name: "Status",
      selector: getLeadStatus,
      sortable: true,
      cell: (row) => {
        const currentStatus = getLeadStatus(row);
        const isLocked = LOCKED_STATUSES.includes(currentStatus);

        const statusClass = currentStatus.replace(/\s/g, "");

        return (
          <select
            className={`${
              styles.leadStatusSelect
            } ${
              styles[`leadStatus${statusClass}`] || ""
            }`}
            value={currentStatus}
            disabled={isUpdatingLeadStatus || isLocked}
            title={
              isLocked
                ? `${currentStatus} leads cannot be changed`
                : undefined
            }
            style={
              isLocked
                ? {
                    cursor: "not-allowed",
                    opacity: 0.75,
                  }
                : undefined
            }
            aria-label={`Lead status for ${
              row.FullName || "enquiry"
            }`}
            onChange={(event) =>
              handleLeadStatusSelect(row, event.target.value)
            }
          >
            {leadStatuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        );
      },
      width: "150px",
    },
    {
      name: "Date",
      selector: (row) => row.PostedDate,
      sortable: true,
      width: "150px",
    },
    // {
    //   name: "Action",
    //   cell: (row) => (
    //     <button
    //       type="button"
    //       className={styles.deleteButton}
    //       onClick={() => handleDelete(row.ContactID)}
    //       disabled={isDeleting}
    //     >
    //       Delete
    //     </button>
    //   ),
    //   width: "110px",
    //   ignoreRowClick: true,
    // },
  ];

  // ===================================================
  // CONDITIONAL ROW STYLES
  // ===================================================

  const conditionalRowStyles = [
    ...Object.entries(STATUS_COLORS).map(([status, color]) => ({
      when: (row) => getLeadStatus(row) === status,
      style: {
        borderLeft: `3px solid ${color}`,
      },
    })),
  ];

  // ===================================================
  // RENDER
  // ===================================================

  return (
    <>
      <main className={styles.page}>
        <section className={styles.panel}>
          <PageHeading />

          <div className={styles.tableToolbar}>
            <StatusSummary
              total={leadData.length}
              counts={leadStatusCounts}
              statuses={leadStatuses}
              activeStatus={leadStatusFilter}
              onSelect={setLeadStatusFilter}
            />

            <div className={styles.toolbar}>
              <div className={styles.filters}>
                <select
                  value={typeFilter}
                  onChange={(event) =>
                    setTypeFilter(event.target.value)
                  }
                  className={styles.filter}
                  aria-label="Filter enquiries by type"
                >
                  <option value="">All lead types</option>

                  {enquiryTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>

                <input
                  type="text"
                  placeholder="Search names, contact details, messages..."
                  value={filterText}
                  onChange={(event) =>
                    setFilterText(event.target.value)
                  }
                  className={styles.search}
                  aria-label="Search visitor enquiries"
                />
              </div>

              <span className={styles.resultCount}>
                {filteredData.length}{" "}
                {filteredData.length === 1
                  ? "enquiry"
                  : "enquiries"}
              </span>
            </div>
          </div>

          {leadsError ? (
            <p className={styles.error}>
              {leadsErrorData?.data?.message ||
                "Unable to load visitor enquiries."}
            </p>
          ) : (
            <DataTable
              columns={columns}
              data={filteredData}
              keyField="ContactID"
              striped
              pagination
              highlightOnHover
              selectableRowsHighlight
              responsive
              paginationRowsPerPageOptions={ROWS_PER_PAGE_OPTIONS}
              paginationPerPage={rowsPerPage}
              onChangeRowsPerPage={handlePerRowsChange}
              customStyles={tableStyles}
              conditionalRowStyles={conditionalRowStyles}
              progressPending={isLoading}
              progressComponent={<SkeletonLoader />}
              noDataComponent="No visitor enquiries found."
            />
          )}
        </section>
      </main>

      {/* ENQUIRY DETAILS POPUP */}

      {selectedEnquiry && (
        <EnquiryDetailsModal
          enquiry={selectedEnquiry}
          onClose={closeDetailsPopup}
        />
      )}

      {/* STATUS REMARK POPUP */}

      {statusChange && (
        <RemarkModal
          statusChange={statusChange}
          remarkText={remarkText}
          onRemarkChange={setRemarkText}
          onClose={closeRemarkPopup}
          onSubmit={handleRemarkSubmit}
          isSaving={isUpdatingLeadStatus}
        />
      )}
    </>
  );
}

// =====================================================
// DATATABLE STYLES
// =====================================================

const tableStyles = {
  table: {
    style: {
      backgroundColor: "transparent",
    },
  },

  headRow: {
    style: {
      minHeight: "46px",
      backgroundColor: "#f8fafc",
      borderBottom: "1px solid #e8edf3",
    },
  },

  headCells: {
    style: {
      color: "#64748b",
      fontSize: "11px",
      fontWeight: "700",
      letterSpacing: "0.06em",
      textTransform: "uppercase",
      paddingLeft: "14px",
      paddingRight: "14px",
    },
  },

  rows: {
    style: {
      minHeight: "64px",
      borderBottom: "1px solid #edf1f5",
      color: "#334155",
      fontSize: "13px",
    },

    highlightOnHoverStyle: {
      backgroundColor: "#f8fbff",
      transitionDuration: "150ms",
      transitionProperty: "background-color",
    },
  },

  cells: {
    style: {
      paddingLeft: "14px",
      paddingRight: "14px",
    },
  },

  subHeader: {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "stretch",
      gap: "12px",
      minHeight: "auto",
      width: "100%",
      padding: "14px 0 18px",
      backgroundColor: "transparent",
    },
  },

  pagination: {
    style: {
      minHeight: "54px",
      borderTop: "1px solid #edf1f5",
      color: "#64748b",
      fontSize: "12px",
    },
  },
};
