
"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import { useCheckLoginQuery } from "@/store/slices/authAPISlice";
import {
  useGetCountryByIdQuery,
  useSaveOrUpdateCountryMutation,
} from "@/store/slices/countryAPISlice";
import { usePagePermission } from "../usePagePermission";
import styles from "../addup-page.module.css";

export default function AddUpdateCountryPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const CountryID = searchParams.get("ID");

  const { data: checkData, isSuccess } = useCheckLoginQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });

  const pagePermission = usePagePermission(checkData);

  const {
    data: countryResponse,
    isLoading: isCountryLoading,
    isError: countryLoadError,
  } = useGetCountryByIdQuery(CountryID, {
    skip: !CountryID,
    refetchOnMountOrArgChange: true,
  });

  const [saveOrUpdateCountry, { isLoading }] =
    useSaveOrUpdateCountryMutation();

  const [formData, setFormData] = useState({
    CountryName: "",
    CountryNameUrl: "",
    ActiveStatus: true,
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isSuccess && !checkData?.loggedIn) {
      router.push("/blue-falcon-admin/login");
    }
  }, [isSuccess, checkData?.loggedIn, router]);

  useEffect(() => {
    if (checkData?.loggedIn && pagePermission.PageID !== 0) {
      const canEdit = CountryID
        ? pagePermission.CanWrite
        : pagePermission.CanAdd;

      if (canEdit !== 1) {
        toast.error(
          `You do not have permission to ${
            CountryID ? "edit" : "add"
          } countries.`
        );

        router.push("/blue-falcon-admin/manage-country");
      }
    }
  }, [checkData, pagePermission, CountryID, router]);

  useEffect(() => {
    if (countryResponse?.success && countryResponse.data) {
      const country = countryResponse.data;

      setFormData({
        CountryName: country.CountryName || "",
        CountryNameUrl: country.CountryNameUrl || "",
        ActiveStatus: Number(country.ActiveStatus) === 1,
      });
    }
  }, [countryResponse]);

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

  const generateCountryUrl = (value) =>
    value
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

  const handleCountryNameChange = (value) => {
    setFormData((previous) => ({
      ...previous,
      CountryName: value,

      // Generate URL automatically only when adding a country
      ...(CountryID
        ? {}
        : {
            CountryNameUrl: generateCountryUrl(value),
          }),
    }));

    setErrors((previous) => ({
      ...previous,
      CountryName: "",
      ...(!CountryID && { CountryNameUrl: "" }),
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const nextErrors = {};

    if (!formData.CountryName.trim()) {
      nextErrors.CountryName = "Please enter a country name.";
    }

    if (!formData.CountryNameUrl.trim()) {
      nextErrors.CountryNameUrl = "Please enter a country URL.";
    } else if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/i.test(formData.CountryNameUrl.trim())) {
      nextErrors.CountryNameUrl =
        "Use letters, numbers, and hyphens only.";
    }

    if (Object.values(nextErrors).some(Boolean)) {
      setErrors(nextErrors);
      return;
    }

    const payload = {
      CountryName: formData.CountryName.trim(),
      CountryNameUrl: formData.CountryNameUrl.trim().toLowerCase(),
      ActiveStatus: formData.ActiveStatus ? 1 : 0,
      CreateBy: checkData?.user?.FullName || checkData?.user?.UserName || checkData?.user?.Name || "Admin Panel",
      UpdatedBy: checkData?.user?.FullName || checkData?.user?.UserName || checkData?.user?.Name || "Admin Panel",
      ...(CountryID ? { CountryID: Number(CountryID) } : {}),
    };

    try {
      const response = await saveOrUpdateCountry(payload).unwrap();

      if (!response.success) {
        toast.error(response.message || "Could not save country.");
        return;
      }

      toast.success(
        response.message ||
          (CountryID
            ? "Country updated successfully."
            : "Country created successfully.")
      );

      router.push("/blue-falcon-admin/manage-country");
    } catch (error) {
      toast.error(error?.data?.message || "Could not save country.");
    }
  };

  return (
    <main className={styles.page}>
      <section className={styles.panel}>
        <div className={styles.header}>
          <div>
            <h1>{CountryID ? "Update Country" : "Add Country"}</h1>
            <p>Manage country name, and active status.</p>
          </div>

          <Link
            className={styles.backButton}
            href="/blue-falcon-admin/manage-country"
          >
            Back to Countries
          </Link>
        </div>

        {countryLoadError && (
          <p className={styles.loadError}>
            Unable to load this country. It may have been deleted.
          </p>
        )}

        {isCountryLoading && CountryID && (
          <p>Loading country details...</p>
        )}

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <div className={styles.field}>
            <label htmlFor="countryName">Country Name*</label>
            <input
              id="countryName"
              value={formData.CountryName}
              onChange={(event) =>
                handleCountryNameChange(event.target.value)
              }
              maxLength={255}
              placeholder="Enter country name"
            />

            {errors.CountryName && (
              <span className={styles.error}>{errors.CountryName}</span>
            )}
          </div>

          <div className={styles.field} style={{ "display":"none" }}>
            <label htmlFor="countryNameUrl">Country URL*</label>
            <input
              id="countryNameUrl"
              value={formData.CountryNameUrl}
              onChange={(event) =>
                handleChange("CountryNameUrl", event.target.value)
              }
              maxLength={255}
              placeholder="e.g. india"
            />

            {errors.CountryNameUrl && (
              <span className={styles.error}>
                {errors.CountryNameUrl}
              </span>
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
              disabled={isLoading || (Boolean(CountryID) && isCountryLoading)}
            >
              {isLoading
                ? "Saving..."
                : CountryID
                  ? "Update Country"
                  : "Save Country"}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
