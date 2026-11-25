
"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";

import { useCheckLoginQuery } from "@/store/slices/authAPISlice";
import { useGetCountriesQuery } from "@/store/slices/countryAPISlice";
import {
  useGetStateByIdQuery,
  useSaveOrUpdateStateMutation,
} from "@/store/slices/stateAPISlice";

import { usePagePermission } from "../usePagePermission";
import styles from "../addup-page.module.css";

export default function AddUpdateStatePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const StateID = searchParams.get("ID");

  const { data: checkData, isSuccess } = useCheckLoginQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });

  const pagePermission = usePagePermission(checkData);

  const {
    data: countriesResponse,
    isLoading: isCountriesLoading,
  } = useGetCountriesQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });

  const {
    data: stateResponse,
    isLoading: isStateLoading,
    isError: stateLoadError,
  } = useGetStateByIdQuery(StateID, {
    skip: !StateID,
    refetchOnMountOrArgChange: true,
  });

  const [saveOrUpdateState, { isLoading: isSaving }] =
    useSaveOrUpdateStateMutation();

  const [formData, setFormData] = useState({
    CountryID: "",
    StateName: "",
    StateNameUrl: "",
    ActiveStatus: true,
  });

  const [errors, setErrors] = useState({});

  const countries = Array.isArray(countriesResponse?.data)
    ? countriesResponse.data
    : [];

  useEffect(() => {
    if (isSuccess && !checkData?.loggedIn) {
      router.push("/blue-falcon-admin/login");
    }
  }, [isSuccess, checkData?.loggedIn, router]);

  useEffect(() => {
    if (checkData?.loggedIn && pagePermission.PageID !== 0) {
      const allowed = StateID
        ? pagePermission.CanWrite
        : pagePermission.CanAdd;

      if (allowed !== 1) {
        toast.error(
          `You do not have permission to ${StateID ? "edit" : "add"} states.`
        );
        router.push("/blue-falcon-admin/manage-state");
      }
    }
  }, [
    checkData?.loggedIn,
    pagePermission.PageID,
    pagePermission.CanWrite,
    pagePermission.CanAdd,
    StateID,
    router,
  ]);

  useEffect(() => {
    if (stateResponse?.success && stateResponse.data) {
      const state = stateResponse.data;

      setFormData({
        CountryID: String(state.CountryID ?? ""),
        StateName: state.StateName || "",
        StateNameUrl: state.StateNameUrl || "",
        ActiveStatus: Number(state.ActiveStatus) === 1,
      });
    }
  }, [stateResponse]);

  const generateStateUrl = (value) =>
    value
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

  const handleChange = (field, value) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
      ...(!StateID && field === "StateName"
        ? { StateNameUrl: generateStateUrl(value) }
        : {}),
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: "",
      ...(!StateID && field === "StateName"
        ? { StateNameUrl: "" }
        : {}),
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const nextErrors = {};

    if (!formData.CountryID) {
      nextErrors.CountryID = "Please select a country.";
    }

    if (!formData.StateName.trim()) {
      nextErrors.StateName = "Please enter a state name.";
    }

    if (!formData.StateNameUrl.trim()) {
      nextErrors.StateNameUrl = "State URL is required.";
    } else if (
      !/^[a-z0-9]+(?:-[a-z0-9]+)*$/i.test(formData.StateNameUrl.trim())
    ) {
      nextErrors.StateNameUrl = "Use letters, numbers, and hyphens only.";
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

    const payload = {
      CountryID: Number(formData.CountryID),
      StateName: formData.StateName.trim(),
      StateNameUrl: formData.StateNameUrl.trim().toLowerCase(),
      ActiveStatus: formData.ActiveStatus ? 1 : 0,
      UpdatedBy: userName,
      ...(!StateID ? { CreateBy: userName } : {}),
      ...(StateID ? { StateID: Number(StateID) } : {}),
    };

    try {
      const response = await saveOrUpdateState(payload).unwrap();

      if (!response?.success) {
        toast.error(response?.message || "Could not save state.");
        return;
      }

      toast.success(
        response.message ||
          (StateID
            ? "State updated successfully."
            : "State created successfully.")
      );

      router.push("/blue-falcon-admin/manage-state");
    } catch (error) {
      toast.error(error?.data?.message || "Could not save state.");
    }
  };

  return (
    <main className={styles.page}>
      <section className={styles.panel}>
        <div className={styles.header}>
          <div>
            <h1>{StateID ? "Update State" : "Add State"}</h1>
            <p>Manage country, state name, and active status.</p>
          </div>

          <Link
            className={styles.backButton}
            href="/blue-falcon-admin/manage-state"
          >
            Back to States
          </Link>
        </div>

        {stateLoadError && (
          <p className={styles.loadError}>
            Unable to load this state. It may have been deleted.
          </p>
        )}

        {isStateLoading && StateID && <p>Loading state details...</p>}

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <div className="form-group-row">
          <div className={styles.field}>
            <label htmlFor="countryID">Country*</label>
            <select
              id="countryID"
              value={formData.CountryID}
              onChange={(event) =>
                handleChange("CountryID", event.target.value)
              }
              disabled={isCountriesLoading}
            >
              <option value="">
                {isCountriesLoading ? "Loading countries..." : "Select country"}
              </option>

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

          <div className={styles.field}>
            <label htmlFor="stateName">State Name*</label>
            <input
              id="stateName"
              value={formData.StateName}
              onChange={(event) =>
                handleChange("StateName", event.target.value)
              }
              maxLength={255}
              placeholder="Enter state name"
            />

            {errors.StateName && (
              <span className={styles.error}>{errors.StateName}</span>
            )}
          </div>

          {/* URL is generated automatically when adding a state. */}
          <div className={styles.field} style={{ display: "none" }}>
            <label htmlFor="stateNameUrl">State URL*</label>
            <input
              id="stateNameUrl"
              value={formData.StateNameUrl}
              onChange={(event) =>
                handleChange("StateNameUrl", event.target.value)
              }
              maxLength={255}
            />

            {errors.StateNameUrl && (
              <span className={styles.error}>{errors.StateNameUrl}</span>
            )}
          </div>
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
                isCountriesLoading ||
                (Boolean(StateID) && isStateLoading)
              }
            >
              {isSaving
                ? "Saving..."
                : StateID
                  ? "Update State"
                  : "Save State"}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
