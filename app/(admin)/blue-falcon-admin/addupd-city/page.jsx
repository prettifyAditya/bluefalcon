
"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";

import { useCheckLoginQuery } from "@/store/slices/authAPISlice";
import { useGetCountriesQuery } from "@/store/slices/countryAPISlice";
import {
  useGetCityByIdQuery,
  useGetStatesByCountryQuery,
  useSaveOrUpdateCityMutation,
} from "@/store/slices/cityAPISlice";

import { usePagePermission } from "../usePagePermission";
import styles from "../addup-page.module.css";

export default function AddUpdateCityPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const CityID = searchParams.get("ID");

  const { data: checkData, isSuccess } = useCheckLoginQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });

  const pagePermission = usePagePermission(checkData);

  const { data: countriesResponse, isLoading: countriesLoading } =
    useGetCountriesQuery(undefined, {
      refetchOnMountOrArgChange: true,
    });

  const [formData, setFormData] = useState({
    CountryID: "",
    StateID: "",
    CityName: "",
    CityNameUrl: "",
    ActiveStatus: true,
  });

  const [errors, setErrors] = useState({});

  const {
    data: cityResponse,
    isLoading: cityLoading,
    isError: cityLoadError,
  } = useGetCityByIdQuery(CityID, {
    skip: !CityID,
    refetchOnMountOrArgChange: true,
  });

  const { data: statesResponse, isLoading: statesLoading } =
    useGetStatesByCountryQuery(formData.CountryID, {
      skip: !formData.CountryID,
    });

  const [saveOrUpdateCity, { isLoading: isSaving }] =
    useSaveOrUpdateCityMutation();

  const countries = Array.isArray(countriesResponse?.data)
    ? countriesResponse.data
    : [];

  const states = Array.isArray(statesResponse?.data)
    ? statesResponse.data
    : [];

  useEffect(() => {
    if (isSuccess && !checkData?.loggedIn) {
      router.push("/blue-falcon-admin/login");
    }
  }, [isSuccess, checkData?.loggedIn, router]);

  useEffect(() => {
    if (checkData?.loggedIn && pagePermission.PageID !== 0) {
      const allowed = CityID
        ? pagePermission.CanWrite
        : pagePermission.CanAdd;

      if (allowed !== 1) {
        toast.error(
          `You do not have permission to ${CityID ? "edit" : "add"} cities.`
        );
        router.push("/blue-falcon-admin/manage-city");
      }
    }
  }, [
    checkData?.loggedIn,
    pagePermission.PageID,
    pagePermission.CanWrite,
    pagePermission.CanAdd,
    CityID,
    router,
  ]);

  useEffect(() => {
    if (cityResponse?.success && cityResponse.data) {
      const city = cityResponse.data;

      setFormData({
        CountryID: String(city.CountryID ?? ""),
        StateID: String(city.StateID ?? ""),
        CityName: city.CityName || "",
        CityNameUrl: city.CityNameUrl || "",
        ActiveStatus: Number(city.ActiveStatus) === 1,
      });
    }
  }, [cityResponse]);

  const generateCityUrl = (value) =>
    value
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

  const handleChange = (field, value) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,

      ...(field === "CountryID" ? { StateID: "" } : {}),

      ...(!CityID && field === "CityName"
        ? { CityNameUrl: generateCityUrl(value) }
        : {}),
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: "",
      ...(field === "CountryID" ? { StateID: "" } : {}),
      ...(!CityID && field === "CityName" ? { CityNameUrl: "" } : {}),
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const nextErrors = {};

    if (!formData.CountryID) {
      nextErrors.CountryID = "Please select a country.";
    }

    if (!formData.StateID) {
      nextErrors.StateID = "Please select a state.";
    }

    if (!formData.CityName.trim()) {
      nextErrors.CityName = "Please enter a city name.";
    }

    if (!formData.CityNameUrl.trim()) {
      nextErrors.CityNameUrl = "City URL is required.";
    } else if (
      !/^[a-z0-9]+(?:-[a-z0-9]+)*$/i.test(formData.CityNameUrl.trim())
    ) {
      nextErrors.CityNameUrl = "Use letters, numbers, and hyphens only.";
    }

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    const userName =
      checkData?.user?.FullName ||
      checkData?.user?.UserName ||
      checkData?.user?.Name ||
      "Admin Panel";

    const payload = {
      CountryID: Number(formData.CountryID),
      StateID: Number(formData.StateID),
      CityName: formData.CityName.trim(),
      CityNameUrl: formData.CityNameUrl.trim().toLowerCase(),
      ActiveStatus: formData.ActiveStatus ? 1 : 0,
      UpdatedBy: userName,
      ...(!CityID ? { CreateBy: userName } : {}),
      ...(CityID ? { CityID: Number(CityID) } : {}),
    };

    try {
      const response = await saveOrUpdateCity(payload).unwrap();

      if (!response?.success) {
        toast.error(response?.message || "Could not save city.");
        return;
      }

      toast.success(
        response.message ||
          (CityID ? "City updated successfully." : "City created successfully.")
      );

      router.push("/blue-falcon-admin/manage-city");
    } catch (error) {
      toast.error(error?.data?.message || "Could not save city.");
    }
  };

  return (
    <main className={styles.page}>
      <section className={styles.panel}>
        <div className={styles.header}>
          <div>
            <h1>{CityID ? "Update City" : "Add City"}</h1>
            <p>Manage country, state, city name, and status.</p>
          </div>
          <Link className={styles.backButton} 
            href="/blue-falcon-admin/manage-city">
            Back to Cities
          </Link>
        </div>

        {cityLoadError && (
          <p className={styles.loadError}>
            Unable to load this city. It may have been deleted.
          </p>
        )}

        {cityLoading && CityID && <p>Loading city details...</p>}

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <div className="form-group-row">
            <div className="form-group">
              <label htmlFor="countryID">Country*</label>
              <select
                id="countryID"
                value={formData.CountryID}
                onChange={(event) =>
                  handleChange("CountryID", event.target.value)
                }
                disabled={countriesLoading}
              >
                <option value="">Select country</option>
                {countries.map((country) => (
                  <option key={country.CountryID} value={country.CountryID}>
                    {country.CountryName}
                  </option>
                ))}
              </select>
              {errors.CountryID && (
                <span className={styles.error}>{errors.CountryID}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="stateID">State*</label>
              <select
                id="stateID"
                value={formData.StateID}
                onChange={(event) => handleChange("StateID", event.target.value)}
                disabled={!formData.CountryID || statesLoading}
              >
                <option value="">
                  {!formData.CountryID
                    ? "Select country first"
                    : statesLoading
                      ? "Loading states..."
                      : "Select state"}
                </option>
                {states.map((state) => (
                  <option key={state.StateID} value={state.StateID}>
                    {state.StateName}
                  </option>
                ))}
              </select>
              {errors.StateID && (
                <span className={styles.error}>{errors.StateID}</span>
              )}
            </div>
          <div className={styles.field}>
            <label htmlFor="cityName">City Name*</label>
            <input
              id="cityName"
              value={formData.CityName}
              onChange={(event) =>
                handleChange("CityName", event.target.value)
              }
              maxLength={255}
              placeholder="Enter city name"
            />
            {errors.CityName && (
              <span className={styles.error}>{errors.CityName}</span>
            )}
          </div>            
          </div>
          <div className={styles.field} style={{ display: "none" }}>
            <label htmlFor="cityNameUrl">City URL*</label>
            <input
              id="cityNameUrl"
              value={formData.CityNameUrl}
              onChange={(event) =>
                handleChange("CityNameUrl", event.target.value)
              }
              maxLength={255}
            />
            {errors.CityNameUrl && (
              <span className={styles.error}>{errors.CityNameUrl}</span>
            )}
          </div>

          <div className={styles.row}>
            <label className={styles.status}>
              <input
                type="checkbox"
                checked={formData.ActiveStatus}
                onChange={(event) =>
                  handleChange("ActiveStatus", event.target.checked)
                }
              />
              Active
            </label>
          </div>

          <div className={styles.formActions}>
            <button
              className={styles.submitButton}
              type="submit"
              disabled={
                isSaving ||
                countriesLoading ||
                (Boolean(CityID) && cityLoading)
              }
            >
              {isSaving ? "Saving..." : CityID ? "Update City" : "Save City"}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
