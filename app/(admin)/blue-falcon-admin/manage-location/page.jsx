
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import DataTable from "react-data-table-component";

import { useCheckLoginQuery } from "@/store/slices/authAPISlice";

import {
  useGetAllLocationDropDownQuery,
  useGetAllLocationsQuery,
  useUpdateLocationActiveStatusMutation,
} from "@/store/slices/locationAPISlice";

import { usePagePermission } from "../usePagePermission";
import styles from "../manage-page.module.css";

export default function ManageLocationPage() {
  const router = useRouter();

  // LOGIN
  const { data: checkData, isSuccess } = useCheckLoginQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });

  const pagePermission = usePagePermission(checkData);

  // FILTER STATES
  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [filterText, setFilterText] = useState("");

  // ALL COUNTRY, STATE AND CITY DROPDOWN DATA - SINGLE API
  const {
    data: dropdownResponse,
    isLoading: isDropdownLoading,
    isError: isDropdownError,
  } = useGetAllLocationDropDownQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });

  const dropdownData = dropdownResponse?.data || {};

  const countries = Array.isArray(dropdownData.countries)
    ? dropdownData.countries
    : [];

  const allStates = Array.isArray(dropdownData.states)
    ? dropdownData.states
    : [];

  const allCities = Array.isArray(dropdownData.cities)
    ? dropdownData.cities
    : [];

  // STATES FILTERED BY COUNTRY
  const states = useMemo(() => {
    if (!selectedCountry) return [];

    return allStates.filter(
      (item) =>
        Number(item.CountryID) === Number(selectedCountry)
    );
  }, [allStates, selectedCountry]);

  // CITIES FILTERED BY COUNTRY AND STATE
  const cities = useMemo(() => {
    if (!selectedCountry || !selectedState) return [];

    return allCities.filter(
      (item) =>
        Number(item.CountryID) === Number(selectedCountry) &&
        Number(item.StateID) === Number(selectedState)
    );
  }, [allCities, selectedCountry, selectedState]);

  // LOCATIONS API
  const {
    data,
    isLoading,
    isError,
  } = useGetAllLocationsQuery(
    {
      ...(selectedCountry && {
        CountryID: selectedCountry,
      }),
      ...(selectedState && {
        StateID: selectedState,
      }),
      ...(selectedCity && {
        CityID: selectedCity,
      }),
      ...(selectedStatus !== "" && {
        ActiveStatus: selectedStatus,
      }),
    },
    {
      refetchOnMountOrArgChange: true,
    }
  );

  // UPDATE STATUS
  const [updateActiveStatus, { isLoading: isUpdating }] =
    useUpdateLocationActiveStatusMutation();

  const locations = Array.isArray(data?.data)
    ? data.data
    : [];

  // LOGIN CHECK
  useEffect(() => {
    if (isSuccess && !checkData?.loggedIn) {
      router.push("/blue-falcon-admin/login");
    }
  }, [isSuccess, checkData?.loggedIn, router]);

  // PAGE PERMISSION
  useEffect(() => {
    if (checkData?.loggedIn && pagePermission.CanRead !== 1) {
      toast.error("You do not have permission to view this page.");
      router.push("/blue-falcon-admin/dashboard");
    }
  }, [checkData?.loggedIn, pagePermission.CanRead, router]);

  // COUNTRY CHANGE
  const handleCountryChange = (value) => {
    setSelectedCountry(value);
    setSelectedState("");
    setSelectedCity("");
  };

  // STATE CHANGE
  const handleStateChange = (value) => {
    setSelectedState(value);
    setSelectedCity("");
  };

  // SEARCH FILTER
  const filteredLocations = useMemo(() => {
    const term = filterText.trim().toLowerCase();

    if (!term) return locations;

    return locations.filter((item) =>
      [
        item.LocationID,
        item.LocationName,
        item.LocationCode,
        item.CountryName,
        item.StateName,
        item.ParentCityName,
        item.CityName,
        item.CreateBy,
        item.UpdatedBy,
      ].some((value) =>
        String(value ?? "").toLowerCase().includes(term)
      )
    );
  }, [locations, filterText]);

  // DATE FORMAT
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

  // DATE CELL
  const dateCell = (date, user) => {
    if (!date) return null;

    return (
      <div
        style={{
          fontSize: "12px",
          lineHeight: "16px",
          padding: "8px 0",
        }}
      >
        <div>{formatDateTime(date)}</div>
        <div>By {user || "-"}</div>
      </div>
    );
  };

  // STATUS UPDATE
  const handleStatusChange = async (item) => {
    if (pagePermission.CanWrite !== 1) {
      toast.error("You do not have permission to update locations.");
      return;
    }

    const nextStatus =
      Number(item.ActiveStatus) === 1 ? 0 : 1;

    const confirmed = window.confirm(
      `Are you sure you want to ${
        nextStatus === 1 ? "activate" : "deactivate"
      } "${item.LocationName}"?`
    );

    if (!confirmed) return;

    try {
      const userName =
        checkData?.user?.FullName ||
        checkData?.user?.UserName ||
        checkData?.user?.Name ||
        "Admin Panel";

      const response = await updateActiveStatus({
        LocationID: item.LocationID,
        ActiveStatus: nextStatus,
        UpdatedBy: userName,
      }).unwrap();

      if (response.success) {
        toast.success(
          response.message || "Status updated successfully."
        );
      } else {
        toast.error(response.message || "Could not update status.");
      }
    } catch (error) {
      toast.error(
        error?.data?.message || "Could not update status."
      );
    }
  };

  // TABLE COLUMNS
  const columns = [
    {
      name: "LOCATION",
      selector: (row) => row.LocationName || "",
      sortable: true,
      grow: 2,
      minWidth: "180px",
      cell: (row) => (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <span className={styles.serial}>
            {row.LocationID}
          </span>

          <span>{row.LocationName || "-"}</span>
        </div>
      ),
    },
    {
      name: "COUNTRY",
      selector: (row) => row.CountryName || "",
      sortable: true,
      minWidth: "120px",
    },
    {
      name: "STATE",
      selector: (row) => row.StateName || "",
      sortable: true,
      minWidth: "120px",
    },
    {
      name: "CITY",
      selector: (row) => row.ParentCityName || row.CityName || "",
      sortable: true,
      minWidth: "120px",
    },
    {
      name: "CODE",
      selector: (row) => row.LocationCode ?? "",
      sortable: true,
      width: "90px",
    },
    {
      name: "STATUS",
      selector: (row) => Number(row.ActiveStatus),
      sortable: true,
      width: "110px",
      cell: (row) => {
        const active = Number(row.ActiveStatus) === 1;

        return (
          <span className={active ? styles.active : styles.inactive}>
            {active ? "Active" : "Inactive"}
          </span>
        );
      },
    },
    {
      name: "STATUS AS",
      width: "115px",
      ignoreRowClick: true,
      cell: (row) => (
        <button
          type="button"
          disabled={isUpdating || pagePermission.CanWrite !== 1}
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
      width: "85px",
      ignoreRowClick: true,
      cell: (row) => (
        <div className={styles.actions}>
          {pagePermission.CanWrite === 1 && (
            <Link
              href={`/blue-falcon-admin/addupd-location?ID=${row.LocationID}`}
              className={styles.iconButton}
              title="Edit Location"
              aria-label={`Edit ${row.LocationName}`}
            >
              ✎
            </Link>
          )}
        </div>
      ),
    },
    {
      name: "CREATED ON",
      selector: (row) => row.CreateOn || "",
      sortable: true,
      minWidth: "210px",
      cell: (row) => dateCell(row.CreateOn, row.CreateBy),
    },
    {
      name: "UPDATED ON",
      selector: (row) => row.UpdatedOn || "",
      sortable: true,
      minWidth: "210px",
      cell: (row) => dateCell(row.UpdatedOn, row.UpdatedBy),
    },
  ];

  // TABLE FILTER TOOLBAR
  const subHeaderComponent = (
    <div className={styles.toolbar}>
      <div className={styles.filters}>

        {/* COUNTRY FILTER */}
        <select
          value={selectedCountry}
          onChange={(e) => handleCountryChange(e.target.value)}
          className={styles.statusFilter}
          disabled={isDropdownLoading}
          aria-label="Filter by country"
        >
          <option value="">
            {isDropdownLoading ? "Loading..." : "All Countries"}
          </option>

          {countries.map((item) => (
            <option
              key={item.CountryID}
              value={item.CountryID}
            >
              {item.CountryName}
            </option>
          ))}
        </select>

        {/* STATE FILTER */}
        <select
          value={selectedState}
          onChange={(e) => handleStateChange(e.target.value)}
          className={styles.statusFilter}
          disabled={!selectedCountry || isDropdownLoading}
          aria-label="Filter by state"
        >
          <option value="">
            {!selectedCountry
              ? "Select Country First"
              : "All States"}
          </option>

          {states.map((item) => (
            <option
              key={item.StateID}
              value={item.StateID}
            >
              {item.StateName}
            </option>
          ))}
        </select>

        {/* CITY FILTER */}
        <select
          value={selectedCity}
          onChange={(e) => setSelectedCity(e.target.value)}
          className={styles.statusFilter}
          disabled={!selectedState || isDropdownLoading}
          aria-label="Filter by city"
        >
          <option value="">
            {!selectedState ? "Select State First" : "All Cities"}
          </option>

          {cities.map((item) => (
            <option
              key={item.CityID}
              value={item.CityID}
            >
              {item.CityName}
            </option>
          ))}
        </select>

        {/* STATUS FILTER */}
        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          className={styles.statusFilter}
          aria-label="Filter by status"
        >
          <option value="">Select Status</option>
          <option value="1">Active</option>
          <option value="0">Inactive</option>
        </select>

        {/* SEARCH */}
        <label className={styles.searchBox}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m16 16 4 4" />
          </svg>

          <input
            type="search"
            placeholder="Search location names..."
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            aria-label="Search locations"
          />
        </label>
      </div>

      {/* ADD BUTTON */}
      <div className={styles.toolbarActions}>
        {pagePermission.CanAdd === 1 && (
          <Link
            href="/blue-falcon-admin/addupd-location"
            className={styles.addButton}
          >
            <span aria-hidden="true">+</span> New Location
          </Link>
        )}
      </div>
    </div>
  );

  return (
    <main className={styles.page}>
      <section className={styles.panel}>
        <h1 className={styles.pageTitle}>Manage Location Data</h1>

        {isDropdownError && (
          <p className={styles.error}>
            Unable to load Country, State and City dropdown data.
          </p>
        )}

        <div className={styles.tableFrame}>
          {isError ? (
            <p className={styles.error}>
              Unable to load locations. Please refresh and try again.
            </p>
          ) : (
            <DataTable
              columns={columns}
              data={filteredLocations}
              keyField="LocationID"
              striped
              pagination
              paginationRowsPerPageOptions={[10, 25, 50, 100]}
              highlightOnHover
              responsive
              subHeader={subHeaderComponent}
              progressPending={isLoading || isDropdownLoading}
              noDataComponent="No locations found."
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
                },
                subHeader: {
                  style: {
                    padding: "0 0 12px",
                    backgroundColor: "transparent",
                  },
                },
              }}
            />
          )}

          <p className={styles.resultCount}>
            Total: {filteredLocations.length}{" "}
            {filteredLocations.length === 1
              ? "Location"
              : "Locations"}
          </p>
        </div>
      </section>
    </main>
  );
}
