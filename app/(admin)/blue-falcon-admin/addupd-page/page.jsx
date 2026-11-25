"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import Link from "next/link";
import {
  useGetStaticByIdQuery,
  useSaveOrUpdateStaticMutation,
} from "@/store/slices/staticAPISlice";
import { useCheckLoginQuery } from "@/store/slices/authAPISlice";
import { usePagePermission } from "../usePagePermission";
import { validateFields } from "@/utils/validateFields";
import styles from "../page.module.css";

const EMPTY_FORM = {
  StaticName: "",
  StaticNameURL: "",
  StaticImage: null,
  StaticPhoneNumber: "",
  StaticEmail: "",
  StaticAddress: "",
  StaticMapIframeLink: "",
  StaticTwitterLink: "",
  StaticFacebookLink: "",
  StaticInstagramLink: "",
  StaticLinkedInLink: "",
  StaticYouTubeLink: "",
  StaticWhatsAppLink: "",
  ActiveStatus: true,
  MetaTitle: "",
  MetaKeywords: "",
  MetaDescriptions: "",
  MetaSchema: "",
};

const PAGE_LIST_ROUTE = "/blue-falcon-admin/manage-page";
const LOGIN_ROUTE = "/blue-falcon-admin/login";

export default function AddUpdStaticData() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const StaticID = searchParams.get("ID");
  const isEditMode = Boolean(StaticID);

  const [formErrors, setFormErrors] = useState({});
  const [previewImage, setPreviewImage] = useState("");
  const [formData, setFormData] = useState(EMPTY_FORM);

  const { data: checkData, isSuccess: isAuthSuccess } = useCheckLoginQuery(
    undefined,
    {
      refetchOnMountOrArgChange: true,
      pollingInterval: 180000,
      skipPollingIfUnfocused: true,
    },
  );

  const pagePermission = usePagePermission(checkData);
  const isPermissionsReady = Boolean(
    checkData?.loggedIn && pagePermission?.PageID !== 0,
  );

  const { data: staticResponse, isLoading: isStaticLoading } =
    useGetStaticByIdQuery(StaticID, {
      skip: !StaticID,
      refetchOnMountOrArgChange: true,
    });

  const [saveOrUpdateStatic, { isLoading: isSaving }] =
    useSaveOrUpdateStaticMutation();

  useEffect(() => {
    if (isAuthSuccess && !checkData?.loggedIn) {
      router.push(LOGIN_ROUTE);
    }
  }, [isAuthSuccess, checkData, router]);

  useEffect(() => {
    if (!isPermissionsReady) return;

    const requiredPermission = isEditMode
      ? pagePermission.CanWrite
      : pagePermission.CanAdd;

    if (requiredPermission !== 1) {
      toast.error(
        `You do not have permission to ${isEditMode ? "edit" : "add"} page`,
      );
      router.push(PAGE_LIST_ROUTE);
    }
  }, [isPermissionsReady, pagePermission, isEditMode, router]);

  useEffect(() => {
    if (!isAuthSuccess || !staticResponse?.success || !staticResponse?.data) {
      return;
    }

    const data = staticResponse.data;
    setFormData({
      StaticName: data.StaticName || "",
      StaticNameURL: data.StaticNameURL || "",
      StaticImage: null,
      StaticPhoneNumber: data.StaticPhoneNumber || "",
      StaticEmail: data.StaticEmail || "",
      StaticAddress: data.StaticAddress || "",
      StaticMapIframeLink: data.StaticMapIframeLink || "",
      StaticTwitterLink: data.StaticTwitterLink || "",
      StaticFacebookLink: data.StaticFacebookLink || "",
      StaticInstagramLink: data.StaticInstagramLink || "",
      StaticLinkedInLink: data.StaticLinkedInLink || "",
      StaticYouTubeLink: data.StaticYouTubeLink || "",
      StaticWhatsAppLink: data.StaticWhatsAppLink || "",
      ActiveStatus: Number(data.ActiveStatus) === 1,
      MetaTitle: data.MetaTitle || "",
      MetaKeywords: data.MetaKeywords || "",
      MetaDescriptions: data.MetaDescriptions || "",
      MetaSchema: data.MetaSchema || "",
    });

    setPreviewImage(
      data.StaticImage ? `/OnlineImages/PageImages/${data.StaticImage}` : "",
    );
  }, [isAuthSuccess, staticResponse]);

  const handleInput = (field, value) => {
    setFormData((previous) => ({ ...previous, [field]: value }));
  };

  const generateSlug = (value) =>
    value
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file.");
      event.target.value = "";
      return;
    }

    handleInput("StaticImage", file);
    setPreviewImage(URL.createObjectURL(file));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const requiredPermission = isEditMode
      ? pagePermission.CanWrite
      : pagePermission.CanAdd;

    if (requiredPermission !== 1) {
      toast.error(
        `You do not have permission to ${isEditMode ? "edit" : "add"} page`,
      );
      return;
    }

    const validationRules = {
      StaticName: {
        required: true,
        requiredMessage: "Please enter static title.",
      },
      StaticNameURL: {
        required: true,
        requiredMessage: "Please enter page URL slug.",
      },
    };

    const errors = validateFields(formData, validationRules);
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      toast.error("Please complete the required fields.");
      return;
    }

    setFormErrors({});

    const payload = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      if (key === "StaticImage") {
        if (value instanceof File) {
          const extension = value.name.includes(".")
            ? value.name.split(".").pop()
            : "jpg";
          const slug = formData.StaticNameURL?.trim() || "static";
          const safeFileName = `${slug}.${extension}`;
          const renamedFile = new File([value], safeFileName, {
            type: value.type,
          });
          payload.append("StaticImage", renamedFile);
        }
      } else if (key === "ActiveStatus") {
        payload.append("ActiveStatus", value ? "1" : "0");
      } else if (typeof value === "string" || typeof value === "number") {
        payload.append(key, String(value));
      }
    });

    payload.append("UpdatedBy", "Admin Panel");
    if (!isEditMode) payload.append("CreateBy", "Admin Panel");
    payload.append("type", "static");
    if (isEditMode) payload.append("StaticID", StaticID);

    try {
      const result = await saveOrUpdateStatic(payload).unwrap();
      if (result?.success) {
        toast.success(result.message || "Page saved successfully.");
        router.push(PAGE_LIST_ROUTE);
      } else {
        toast.error(result?.message || "Save failed.");
      }
    } catch (error) {
      console.error("Save static page error:", error);
      toast.error(error?.data?.message || "Something went wrong while saving.");
    }
  };

  const renderTextField = (label, field, placeholder = "", type = "text") => (
    <div className="form-group" key={field}>
      <label htmlFor={field}>{label}</label>
      <input
        id={field}
        name={field}
        type={type}
        placeholder={placeholder}
        value={formData[field] ?? ""}
        onChange={(event) => handleInput(field, event.target.value)}
      />
    </div>
  );

  return (
    <main className={`${styles.page} add_update container`}>
      <div className={`form-box ${styles.formCard}`}>
        <div className={styles.formHeader}>
          <div>
            <p className={styles.eyebrow}>CONTENT MANAGEMENT</p>
            <h1>{isEditMode ? "Update page" : "Create a page"}</h1>
            <p className={styles.subtitle}>
              Manage page details, contact information, social links, and SEO
              metadata.
            </p>
          </div>
          <Link href={PAGE_LIST_ROUTE} className={styles.headerBack}>
            Back to pages
          </Link>
        </div>

        {isEditMode && isStaticLoading ? (
          <p>Loading page details...</p>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-group-row">
              <div
                className="form-group displayorder"
                style={{ width: "100%" }}
              >
                <label htmlFor="StaticName">Page Title*</label>
                <input
                  id="StaticName"
                  name="StaticName"
                  type="text"
                  placeholder="e.g. About Us"
                  value={formData.StaticName}
                  onChange={(event) => {
                    const value = event.target.value;
                    setFormData((previous) => ({
                      ...previous,
                      StaticName: value,
                      StaticNameURL: isEditMode
                        ? previous.StaticNameURL
                        : generateSlug(value),
                      MetaTitle:
                        !isEditMode && !previous.MetaTitle
                          ? `${value} | Blue Falcon`
                          : previous.MetaTitle,
                    }));
                    setFormErrors((previous) => ({
                      ...previous,
                      StaticName: "",
                    }));
                  }}
                />
                {formErrors.StaticName && (
                  <p className="error">{formErrors.StaticName}</p>
                )}
              </div>
            </div>

            <div className="form-group-row" style={{ "display":"none" }}>
              <div className="form-group" style={{ width: "100%" }}>
                <label htmlFor="StaticNameURL">Page URL Slug*</label>
                <input
                  id="StaticNameURL"
                  name="StaticNameURL"
                  type="text"
                  placeholder="about-us"
                  value={formData.StaticNameURL}
                  onChange={(event) =>
                    handleInput("StaticNameURL", event.target.value)
                  }
                />
                {formErrors.StaticNameURL && (
                  <p className="error">{formErrors.StaticNameURL}</p>
                )}
              </div>
            </div>

            <div className="form-group-row file-uploade-sec" style={{ "display":"none" }}>
              <div className="colA">
                <div className="form-group">
                  <label htmlFor="StaticImage">Page Image</label>
                  <input
                    id="StaticImage"
                    name="StaticImage"
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                  />
                  <span className="hint-text">
                    Upload an image. Leave empty to keep the current image when
                    editing.
                  </span>
                </div>
                {previewImage && (
                  <div className="file-image-sec">
                    <img
                      src={previewImage}
                      alt="Page image preview"
                      width={150}
                      style={{ maxWidth: "100%", height: "auto" }}
                    />
                  </div>
                )}
              </div>
            </div>
            {Number(StaticID) === 4 && (
              <>
                <div className={styles.sectionHeading}>
                  <div>
                    <p className={styles.eyebrow}>PAGE DETAILS</p>
                    <h2>Contact and location information</h2>
                  </div>
                </div>

                <div className="form-group-row">
                  {renderTextField(
                    "Address",
                    "StaticAddress",
                    "Enter business address",
                  )}
                  {renderTextField(
                    "Email",
                    "StaticEmail",
                    "contact@example.com",
                    "email",
                  )}
                  {renderTextField(
                    "Phone Number",
                    "StaticPhoneNumber",
                    "+91 9876543210",
                    "tel",
                  )}
                </div>
                <div className="form-group-row">
                  <div className="form-group" style={{ width: "100%" }}>
                    <label htmlFor="StaticMapIframeLink">
                      Google Map / Map iframe link
                    </label>
                    <textarea
                      id="StaticMapIframeLink"
                      name="StaticMapIframeLink"
                      rows={3}
                      placeholder="Paste map iframe URL or map link"
                      value={formData.StaticMapIframeLink}
                      onChange={(event) =>
                        handleInput("StaticMapIframeLink", event.target.value)
                      }
                    />
                  </div>
                </div>

                <div className={styles.sectionHeading}>
                  <div>
                    <p className={styles.eyebrow}>SOCIAL PROFILES</p>
                    <h2>Social media links</h2>
                  </div>
                </div>

                <div className="form-group-row">
                  {renderTextField(
                    "X / Twitter",
                    "StaticTwitterLink",
                    "https://x.com/yourprofile",
                    "url",
                  )}
                  {renderTextField(
                    "Facebook",
                    "StaticFacebookLink",
                    "https://facebook.com/yourpage",
                    "url",
                  )}
                  {renderTextField(
                    "Instagram",
                    "StaticInstagramLink",
                    "https://instagram.com/yourprofile",
                    "url",
                  )}
                </div>
                <div className="form-group-row">
                  {renderTextField(
                    "LinkedIn",
                    "StaticLinkedInLink",
                    "https://linkedin.com/company/yourcompany",
                    "url",
                  )}
                  {renderTextField(
                    "YouTube",
                    "StaticYouTubeLink",
                    "https://youtube.com/@yourchannel",
                    "url",
                  )}
                  {renderTextField(
                    "WhatsApp",
                    "StaticWhatsAppLink",
                    "https://wa.me/919876543210",
                    "url",
                  )}
                </div>
              </>
              )}
            <div className="form-group-row statusac mt-3 mb-4" style={{ "display":"none" }}>
              <input
                type="checkbox"
                id="ActiveStatus"
                name="ActiveStatus"
                checked={formData.ActiveStatus}
                onChange={(event) =>
                  handleInput("ActiveStatus", event.target.checked)
                }
              />
              <label htmlFor="ActiveStatus">Status (Active/Inactive)</label>
            </div>

            <section className={styles.seoSection}>
              <div className={styles.sectionHeading}>
                <div>
                  <p className={styles.eyebrow}>SEARCH VISIBILITY</p>
                  <h2>SEO information</h2>
                </div>
                <span>Optional</span>
              </div>
              {renderTextField(
                "Meta Title",
                "MetaTitle",
                "e.g. About Us | Blue Falcon",
              )}
              {renderTextField(
                "Meta Keywords",
                "MetaKeywords",
                "e.g. company, services, about us",
              )}
              <div className="form-group">
                <label htmlFor="MetaDescriptions">Meta Description</label>
                <textarea
                  id="MetaDescriptions"
                  name="MetaDescriptions"
                  rows={3}
                  placeholder="Write a short search engine description"
                  value={formData.MetaDescriptions}
                  onChange={(event) =>
                    handleInput("MetaDescriptions", event.target.value)
                  }
                />
              </div>
              <div className="form-group">
                <label htmlFor="MetaSchema">Meta Schema</label>
                <textarea
                  id="MetaSchema"
                  name="MetaSchema"
                  rows={5}
                  placeholder='{"@context":"https://schema.org","@type":"Organization"}'
                  value={formData.MetaSchema}
                  onChange={(event) =>
                    handleInput("MetaSchema", event.target.value)
                  }
                />
              </div>
            </section>

            <div className={styles.formActions}>
              <Link href={PAGE_LIST_ROUTE} className={styles.cancelButton}>
                Cancel
              </Link>
              <button
                type="submit"
                className={`submit-btn ${styles.saveButton}`}
                disabled={isSaving}
              >
                {isSaving
                  ? "Saving..."
                  : isEditMode
                    ? "Save changes"
                    : "Save page"}
              </button>
            </div>
          </form>
        )}
      </div>
    </main>
  );
}
