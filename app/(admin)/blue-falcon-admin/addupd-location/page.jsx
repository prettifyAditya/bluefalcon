
"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";

import { useCheckLoginQuery } from "@/store/slices/authAPISlice";

import {
  useGetAllLocationDropDownQuery,
  useGetLocationByIdQuery,
  useSaveOrUpdateLocationMutation,
} from "@/store/slices/locationAPISlice";

import { usePagePermission } from "../usePagePermission";
import styles from "../addup-page.module.css";

export default function AddUpdateLocationPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const LocationID = searchParams.get("ID");

  // LOGIN
  const { data: checkData, isSuccess } = useCheckLoginQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });

  const pagePermission = usePagePermission(checkData);

  // DROPDOWN API
  const {
    data: dropdownResponse,
    isLoading: isDropdownLoading,
    isError: isDropdownError,
  } = useGetAllLocationDropDownQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });

  const dropdownData = dropdownResponse?.data || {};

  const countries = useMemo(
    () => Array.isArray(dropdownData.countries)
      ? dropdownData.countries
      : [],
    [dropdownData.countries]
  );

  const allStates = useMemo(
    () => Array.isArray(dropdownData.states)
      ? dropdownData.states
      : [],
    [dropdownData.states]
  );

  const allCities = useMemo(
    () => Array.isArray(dropdownData.cities)
      ? dropdownData.cities
      : [],
    [dropdownData.cities]
  );

  // LOCATION DETAILS
  const {
    data: locationResponse,
    isLoading: isLocationLoading,
    isError: locationLoadError,
  } = useGetLocationByIdQuery(LocationID, {
    skip: !LocationID,
    refetchOnMountOrArgChange: true,
  });

  // SAVE API
  const [saveOrUpdateLocation, { isLoading }] =
    useSaveOrUpdateLocationMutation();

  // FORM DATA
  const [formData, setFormData] = useState({
    CountryID: "",
    StateID: "",
    CityID: "",
    LocationName: "",
    LocationCode: "",
    ActiveStatus: true,
  });

  const [errors, setErrors] = useState({});

  // STATES FILTER BY COUNTRY
  const states = useMemo(() => {
    if (!formData.CountryID) return [];

    return allStates.filter(
      (item) =>
        Number(item.CountryID) === Number(formData.CountryID)
    );
  }, [allStates, formData.CountryID]);

  // CITIES FILTER BY COUNTRY AND STATE
  const cities = useMemo(() => {
    if (!formData.CountryID || !formData.StateID) return [];

    return allCities.filter(
      (item) =>
        Number(item.CountryID) === Number(formData.CountryID) &&
        Number(item.StateID) === Number(formData.StateID)
    );
  }, [allCities, formData.CountryID, formData.StateID]);

  // LOGIN CHECK
  useEffect(() => {
    if (isSuccess && !checkData?.loggedIn) {
      router.push("/blue-falcon-admin/login");
    }
  }, [isSuccess, checkData?.loggedIn, router]);

  // PAGE PERMISSION
  useEffect(() => {
    if (checkData?.loggedIn && pagePermission.PageID !== 0) {
      const allowed = LocationID
        ? pagePermission.CanWrite
        : pagePermission.CanAdd;

      if (allowed !== 1) {
        toast.error(
          `You do not have permission to ${
            LocationID ? "edit" : "add"
          } locations.`
        );

        router.push("/blue-falcon-admin/manage-location");
      }
    }
  }, [checkData?.loggedIn, pagePermission, LocationID, router]);

  // LOAD EXISTING LOCATION
  useEffect(() => {
    if (locationResponse?.success && locationResponse.data) {
      const location = locationResponse.data;

      setFormData({
        CountryID: String(location.CountryID ?? ""),
        StateID: String(location.StateID ?? ""),
        CityID: String(location.CityID ?? ""),
        LocationName: location.LocationName || "",
        LocationCode:
          location.LocationCode !== null &&
          location.LocationCode !== undefined
            ? String(location.LocationCode)
            : "",
        ActiveStatus: Number(location.ActiveStatus) === 1,
      });
    }
  }, [locationResponse]);

  // COMMON CHANGE
  const handleChange = (field, value) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: "",
    }));
  };

  // COUNTRY CHANGE
  const handleCountryChange = (value) => {
    setFormData((previous) => ({
      ...previous,
      CountryID: value,
      StateID: "",
      CityID: "",
    }));

    setErrors((previous) => ({
      ...previous,
      CountryID: "",
      StateID: "",
      CityID: "",
    }));
  };

  // STATE CHANGE
  const handleStateChange = (value) => {
    setFormData((previous) => ({
      ...previous,
      StateID: value,
      CityID: "",
    }));

    setErrors((previous) => ({
      ...previous,
      StateID: "",
      CityID: "",
    }));
  };

  // LOCATION CODE CHANGE
  const handleLocationCodeChange = (value) => {
    const numericValue = value.replace(/\D/g, "").slice(0, 6);

    handleChange("LocationCode", numericValue);
  };

  // FORM SUBMIT
  const handleSubmit = async (event) => {
    event.preventDefault();

    const nextErrors = {};

    if (!formData.CountryID) {
      nextErrors.CountryID = "Please select country.";
    }

    if (!formData.StateID) {
      nextErrors.StateID = "Please select state.";
    }

    if (!formData.CityID) {
      nextErrors.CityID = "Please select city.";
    }

    if (!formData.LocationName.trim()) {
      nextErrors.LocationName = "Please enter location name.";
    }

    // 6 DIGIT LOCATION PIN CODE VALIDATION
    const locationCode = String(formData.LocationCode).trim();

    if (!/^\d{6}$/.test(locationCode)) {
      nextErrors.LocationCode =
        "Please enter a valid 6-digit PIN code.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const userName =
      checkData?.user?.FullName ||
      checkData?.user?.UserName ||
      checkData?.user?.Name ||
      "Admin Panel";

    // PAYLOAD
    const payload = {
      CountryID: Number(formData.CountryID),
      StateID: Number(formData.StateID),
      CityID: Number(formData.CityID),
      LocationName: formData.LocationName.trim(),

      // Keep PIN code as STRING
      LocationCode: locationCode,

      ActiveStatus: formData.ActiveStatus ? 1 : 0,
      UpdatedBy: userName,

      ...(LocationID
        ? { LocationID: Number(LocationID) }
        : { CreateBy: userName }),
    };

    try {
      const response = await saveOrUpdateLocation(payload).unwrap();

      if (!response.success) {
        toast.error(response.message || "Could not save location.");
        return;
      }

      toast.success(
        response.message ||
          (LocationID
            ? "Location updated successfully."
            : "Location created successfully.")
      );

      router.push("/blue-falcon-admin/manage-location");

    } catch (error) {
      toast.error(
        error?.data?.message || "Could not save location."
      );
    }
  };

  return (
    <main className={styles.page}>
      <section className={styles.panel}>

        {/* HEADER */}
        <div className={styles.header}>
          <div>
            <h1>
              {LocationID ? "Update Location" : "Add Location"}
            </h1>

            <p>
              Manage country, state, city, location name, code and status.
            </p>
          </div>

          <Link
            href="/blue-falcon-admin/manage-location"
            className={styles.backButton}
          >
            Back to Locations
          </Link>
        </div>

        {/* ERRORS */}
        {locationLoadError && (
          <p className={styles.loadError}>
            Unable to load this location. It may have been deleted.
          </p>
        )}

        {isDropdownError && (
          <p className={styles.loadError}>
            Unable to load country, state and city data.
            Please refresh and try again.
          </p>
        )}

        {isLocationLoading && LocationID && (
          <p>Loading location details...</p>
        )}

        {/* FORM */}
        <form
          className={styles.form}
          onSubmit={handleSubmit}
          noValidate
        >

          {/* COUNTRY STATE CITY */}
          <div className="form-group-row">

            {/* COUNTRY */}
            <div className="form-group">
              <label htmlFor="countryID">Country*</label>

              <select
                id="countryID"
                value={formData.CountryID}
                onChange={(e) =>
                  handleCountryChange(e.target.value)
                }
                disabled={isDropdownLoading}
              >
                <option value="">
                  {isDropdownLoading
                    ? "Loading countries..."
                    : "Select Country"}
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

              {errors.CountryID && (
                <span className={styles.error}>
                  {errors.CountryID}
                </span>
              )}
            </div>

            {/* STATE */}
            <div className="form-group">
              <label htmlFor="stateID">State*</label>

              <select
                id="stateID"
                value={formData.StateID}
                onChange={(e) =>
                  handleStateChange(e.target.value)
                }
                disabled={
                  !formData.CountryID ||
                  isDropdownLoading ||
                  states.length === 0
                }
              >
                <option value="">
                  {!formData.CountryID
                    ? "Select Country First"
                    : isDropdownLoading
                      ? "Loading states..."
                      : states.length === 0
                        ? "No States Found"
                        : "Select State"}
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

              {errors.StateID && (
                <span className={styles.error}>
                  {errors.StateID}
                </span>
              )}
            </div>

            {/* CITY */}
            <div className="form-group">
              <label htmlFor="cityID">City*</label>

              <select
                id="cityID"
                value={formData.CityID}
                onChange={(e) =>
                  handleChange("CityID", e.target.value)
                }
                disabled={
                  !formData.StateID ||
                  isDropdownLoading ||
                  cities.length === 0
                }
              >
                <option value="">
                  {!formData.StateID
                    ? "Select State First"
                    : isDropdownLoading
                      ? "Loading cities..."
                      : cities.length === 0
                        ? "No Cities Found"
                        : "Select City"}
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

              {errors.CityID && (
                <span className={styles.error}>
                  {errors.CityID}
                </span>
              )}
            </div>
          </div>

          {/* LOCATION NAME AND CODE */}
          <div className="form-group-row">

            {/* LOCATION NAME */}
            <div className="form-group">
              <label htmlFor="locationName">Location Name*</label>

              <input
                id="locationName"
                type="text"
                maxLength={255}
                placeholder="Enter location name"
                value={formData.LocationName}
                onChange={(e) =>
                  handleChange("LocationName", e.target.value)
                }
              />

              {errors.LocationName && (
                <span className={styles.error}>
                  {errors.LocationName}
                </span>
              )}
            </div>

            {/* LOCATION CODE */}
            <div className="form-group">
              <label htmlFor="locationCode">
                Location Code (PIN Code)*
              </label>

              <input
                id="locationCode"
                type="text"
                inputMode="numeric"
                autoComplete="postal-code"
                maxLength={6}
                placeholder="Enter 6-digit PIN code"
                value={formData.LocationCode}
                onChange={(e) =>
                  handleLocationCodeChange(e.target.value)
                }
              />

              {errors.LocationCode && (
                <span className={styles.error}>
                  {errors.LocationCode}
                </span>
              )}
            </div>
          </div>

          {/* STATUS */}
          <div className={styles.row}>
            <label className={styles.status}>
              <input
                type="checkbox"
                checked={formData.ActiveStatus}
                onChange={(e) =>
                  handleChange("ActiveStatus", e.target.checked)
                }
              />
              Active
            </label>
          </div>

          {/* SUBMIT */}
          <div className={styles.formActions}>
            <button
              className={styles.submitButton}
              type="submit"
              disabled={
                isLoading ||
                isDropdownLoading ||
                (Boolean(LocationID) && isLocationLoading)
              }
            >
              {isLoading
                ? "Saving..."
                : LocationID
                  ? "Update Location"
                  : "Save Location"}
            </button>
          </div>

        </form>
      </section>
    </main>
  );
}
