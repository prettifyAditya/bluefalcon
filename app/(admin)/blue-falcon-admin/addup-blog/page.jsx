
"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import Link from "next/link";
import nextDynamic from "next/dynamic";
import "suneditor/dist/css/suneditor.min.css";

import { useCheckLoginQuery } from "@/store/slices/authAPISlice";
import { useGetBlogByIdQuery, useSaveOrUpdateBlogMutation, useGetMaxDisplayOrderQuery, } from "@/store/slices/blogAPISlice";
import { usePagePermission } from "../usePagePermission";
import { validateFields } from "@/utils/validateFields";
import styles from "../addup-page.module.css";

const SunEditor = nextDynamic(() => import("suneditor-react"), {
  ssr: false,
});

export default function AddUpdBlogData() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const BlogID = searchParams.get("ID");

  // Login
  const { data: checkData, isSuccess } = useCheckLoginQuery(undefined, {
    refetchOnMountOrArgChange: true,
    pollingInterval: 180000,
    skipPollingIfUnfocused: true,
  });

  const pagePermission = usePagePermission(checkData);

  // Maximum display order
  const {
    data: maxOrderData,
    isLoading: isMaxOrderLoading,
  } = useGetMaxDisplayOrderQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });

  // Get blog details
  const {
    data: blogData,
    isLoading: isBlogLoading,
  } = useGetBlogByIdQuery(BlogID, {
    skip: !BlogID,
    refetchOnMountOrArgChange: true,
  });

  const [saveOrUpdateBlog, { isLoading }] =
    useSaveOrUpdateBlogMutation();

  const [formErrors, setFormErrors] = useState({});

  const [formData, setFormData] = useState({
    BlogName: "",
    BlogNameURL: "",
    BlogImage: null,
    BlogBannerImage: null,
    Description: "",
    MetaTitle: "",
    MetaKeywords: "",
    MetaDescriptions: "",
    MetaSchema: "",
    ActiveStatus: true,
    DisplayOrder: 0,
  });

  const [previewImage, setPreviewImage] = useState("");
  const [previewBanner, setPreviewBanner] = useState("");

  // Login validation
  useEffect(() => {
    if (isSuccess && !checkData?.loggedIn) {
      router.push("/blue-falcon-admin/login");
    }
  }, [isSuccess, checkData?.loggedIn, router]);

  // Permission validation
  useEffect(() => {
    if (checkData?.loggedIn && pagePermission?.PageID !== 0) {
      const requiredPermission = BlogID
        ? pagePermission.CanWrite
        : pagePermission.CanAdd;

      if (requiredPermission !== 1) {
        toast.error(
          `You do not have permission to ${BlogID ? "edit" : "add"
          } blog post`
        );

        router.push("/blue-falcon-admin/manage-blog");
      }
    }
  }, [checkData, pagePermission, BlogID, router]);

  // Load existing blog OR automatically assign display order
  useEffect(() => {
    if (BlogID && blogData?.success && blogData?.data) {
      const data = blogData.data;

      setFormData({
        BlogName: data.BlogName || "",
        BlogNameURL: data.BlogNameURL || "",
        BlogImage: null,
        BlogBannerImage: null,
        Description: data.Description || "",
        MetaTitle: data.MetaTitle || "",
        MetaKeywords: data.MetaKeywords || "",
        MetaDescriptions: data.MetaDescriptions || "",
        MetaSchema: data.MetaSchema || "",
        ActiveStatus: Number(data.ActiveStatus) === 1,
        DisplayOrder: Number(data.DisplayOrder) || 0,
      });

      setPreviewImage(
        data.BlogImage
          ? `/OnlineImages/BlogImages/${data.BlogImage}`
          : ""
      );

      setPreviewBanner(
        data.BlogBannerImage
          ? `/OnlineImages/BlogImages/${data.BlogBannerImage}`
          : ""
      );
    }

    // Only for NEW blog
    // Existing blog display order must never change automatically
    if (
      !BlogID &&
      maxOrderData?.maxOrder !== undefined &&
      maxOrderData?.maxOrder !== null
    ) {
      setFormData((prev) => ({
        ...prev,
        DisplayOrder: Number(maxOrderData.maxOrder) + 1,
      }));
    }
  }, [blogData, maxOrderData, BlogID]);

  // Common input handler
  const handleInput = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    setFormErrors((prev) => ({
      ...prev,
      [field]: "",
    }));
  };

  // Generate URL
  const generateSlug = (text) =>
    text
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");

  // Rename uploaded files
  const handleFileRename = (file, nameSuffix = "") => {
    const ext = file.name.split(".").pop();
    const slug = formData.BlogNameURL?.replace(/\s+/g, "-") || "blog";

    return new File(
      [file],
      `${slug}${nameSuffix}.${ext}`,
      { type: file.type }
    );
  };

  // Validation
  const validationRules = {
    BlogName: {
      required: true,
      requiredMessage: "Please enter a title.",
    },
    BlogNameURL: {
      required: true,
      requiredMessage: "Please enter a URL.",
    },
    BlogImage: {
      required: !BlogID,
      requiredMessage: "Please upload an image.",
    },
  };

  // Submit
  const handleSubmit = async (event) => {
    event?.preventDefault();

    const requiredPermission = BlogID
      ? pagePermission.CanWrite
      : pagePermission.CanAdd;

    if (requiredPermission !== 1) {
      toast.error(
        `You do not have permission to ${BlogID ? "edit" : "add"
        } blog post`
      );
      return;
    }

    // Wait for automatic order before creating a new blog
    if (!BlogID && isMaxOrderLoading) {
      toast.error("Please wait. Display order is loading.");
      return;
    }

    if (
      !BlogID &&
      (maxOrderData?.maxOrder === undefined ||
        maxOrderData?.maxOrder === null)
    ) {
      toast.error("Unable to generate display order. Please try again.");
      return;
    }

    const errors = validateFields(formData, validationRules);

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});

    const data = new FormData();

    Object.entries(formData).forEach(([key, value]) => {
      if (key === "BlogImage" && value instanceof File) {
        data.append("BlogImage", handleFileRename(value));
      } else if (key === "BlogBannerImage" && value instanceof File) {
        data.append(
          "BlogBannerImage",
          handleFileRename(value, "-banner")
        );
      } else if (key === "ActiveStatus") {
        data.append(key, value ? "1" : "0");
      } else if (
        typeof value === "string" ||
        typeof value === "number"
      ) {
        data.append(key, value.toString());
      }
    });

    const adminName =
      checkData?.user?.FullName ||
      checkData?.user?.UserName ||
      checkData?.user?.Name ||
      "Admin Panel";

    data.append("UpdatedBy", adminName);

    if (BlogID) {
      data.append("BlogID", BlogID);
    } else {
      data.append("CreateBy", adminName);
    }

    try {
      const res = await saveOrUpdateBlog(data).unwrap();

      if (res.success) {
        toast.success(
          res.message ||
          (BlogID
            ? "Blog updated successfully."
            : "Blog created successfully.")
        );

        router.push("/blue-falcon-admin/manage-blog");
      } else {
        toast.error(res.message || "Save failed");
      }
    } catch (error) {
      console.error("Blog Submit Error:", error);
      console.error("API Response:", error?.data);

      toast.error(
        error?.data?.message || "Something went wrong."
      );
    }
  };

  // SunEditor options
  const editorOptions = {
    buttonList: [
      ["undo", "redo"],
      ["font", "fontSize", "formatBlock"],
      ["bold", "underline", "italic", "strike", "subscript", "superscript"],
      ["removeFormat"],
      "/",
      [
        "fontColor",
        "hiliteColor",
        "outdent",
        "indent",
        "align",
        "horizontalRule",
        "list",
        "table",
      ],
      ["link", "image", "video"],
      ["fullScreen", "showBlocks", "codeView"],
      ["preview", "print"],
    ],
    minHeight: "200px",
  };

  return (
    <main className={`${styles.page} add_update container`}>
      <div className={`form-box ${styles.formCard}`}>

        {/* Header */}
        <div className={styles.formHeader}>
          <div>
            <h1>
              {BlogID ? "Update blog" : "Create a blog"}
            </h1>

            <p className={styles.subtitle}>
              Add your article details, images, and search metadata.
            </p>
          </div>

          <Link
            href="/blue-falcon-admin/manage-blog"
            className={styles.headerBack}
          >
            Back to blogs
          </Link>
        </div>

        {isBlogLoading && BlogID && (
          <p>Loading blog details...</p>
        )}

        {/* Blog Title and URL */}
        <div className="form-group-row">
          <div className="form-group">
            <label>Blog Title*</label>

            <input
              type="text"
              placeholder="e.g. Industry Innovations 2024"
              value={formData.BlogName}
              onChange={(e) => {
                const val = e.target.value;

                handleInput("BlogName", val);

                if (!BlogID) {
                  handleInput("BlogNameURL", generateSlug(val));
                  handleInput(
                    "MetaTitle",
                    `${val} | Blue Falcon`
                  );
                }
              }}
            />

            {formErrors.BlogName && (
              <p className="error">{formErrors.BlogName}</p>
            )}
          </div>

          <div className="form-group">
            <label>Blog URL*</label>

            <input
              type="text"
              placeholder="e.g. industry-innovations-2024"
              value={formData.BlogNameURL}
              onChange={(e) =>
                handleInput("BlogNameURL", e.target.value)
              }
            />

            {formErrors.BlogNameURL && (
              <p className="error">{formErrors.BlogNameURL}</p>
            )}
          </div>
        </div>

        {/* Images */}
        <div
          className={`form-group-row file-uploade-sec ${styles.uploadRow}`}
        >
          <div className={styles.uploadColumn}>
            <div className="form-group">
              <label>Thumbnail image*</label>

              <p className={styles.fieldHint}>
                Main image shown with your article.
              </p>

              <input
                type="file"
                accept="image/*"
                className={styles.fileInput}
                onChange={(e) => {
                  const file = e.target.files?.[0];

                  if (file) {
                    handleInput("BlogImage", file);
                    setPreviewImage(URL.createObjectURL(file));
                  }
                }}
              />

              {previewImage && (
                <img
                  src={previewImage}
                  alt="Thumbnail preview"
                  className={styles.imagePreview}
                />
              )}

              {formErrors.BlogImage && (
                <p className="error">{formErrors.BlogImage}</p>
              )}
            </div>
          </div>

          <div className={styles.uploadColumn}>
            <div className="form-group">
              <label>Banner image*</label>

              <p className={styles.fieldHint}>
                Wide image used at the top of the article.
              </p>

              <input
                type="file"
                accept="image/*"
                className={styles.fileInput}
                onChange={(e) => {
                  const file = e.target.files?.[0];

                  if (file) {
                    handleInput("BlogBannerImage", file);
                    setPreviewBanner(URL.createObjectURL(file));
                  }
                }}
              />

              {previewBanner && (
                <img
                  src={previewBanner}
                  alt="Banner preview"
                  className={styles.bannerPreview}
                />
              )}
            </div>
          </div>
        </div>

        {/* Description */}
        <div className={`form-group ${styles.descriptionGroup}`}>
          <label>Description</label>

          <div className={styles.editorFrame}>
            <SunEditor
              lang="en"
              name="Description"
              width="100%"
              height="200px"
              setContents={formData.Description || ""}
              onChange={(content) =>
                handleInput("Description", content)
              }
              setOptions={editorOptions}
            />
          </div>
        </div>

        {/* Display Order and Status */}
        <div className={styles.orderStatusRow}>
          <div className={styles.fieldBlock}>
            <label className={styles.inlineLabel}>Display Order</label>

            <input
              className={styles.inlineInput}
              type="number"
              value={formData.DisplayOrder}
              readOnly
            />
          </div>

          <div className={styles.fieldBlock}>
            <label className={styles.inlineLabel}>Status</label>

            <div className={styles.statusToggle}>
              <input
                type="checkbox"
                id="chkActiveStatus"
                checked={formData.ActiveStatus}
                onChange={(e) =>
                  handleInput("ActiveStatus", e.target.checked)
                }
              />

              <span>{formData.ActiveStatus ? "Active" : "Inactive"}</span>
            </div>
          </div>
        </div>

        {/* SEO */}
        <section className={styles.seoSection}>
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.eyebrow}>
                SEARCH VISIBILITY
              </p>
              <h2>SEO information</h2>
            </div>

            <span>Optional</span>
          </div>

          <div className="form-group">
            <label className="block-label">Meta Title</label>

            <input
              type="text"
              placeholder="Enter meta title"
              value={formData.MetaTitle}
              onChange={(e) =>
                handleInput("MetaTitle", e.target.value)
              }
            />
          </div>

          <div className="form-group">
            <label className="block-label">Meta Keywords</label>

            <input
              type="text"
              placeholder="Enter meta keywords"
              value={formData.MetaKeywords}
              onChange={(e) =>
                handleInput("MetaKeywords", e.target.value)
              }
            />
          </div>

          <div className="form-group">
            <label className="block-label">Meta Descriptions</label>

            <input
              type="text"
              placeholder="Enter meta description"
              value={formData.MetaDescriptions}
              onChange={(e) =>
                handleInput("MetaDescriptions", e.target.value)
              }
            />
          </div>

          <div className="form-group">
            <label className="block-label">Meta Schema</label>

            <input
              type="text"
              placeholder='{"@context": "https://schema.org", "@type": "BlogPosting"}'
              value={formData.MetaSchema}
              onChange={(e) =>
                handleInput("MetaSchema", e.target.value)
              }
            />
          </div>
        </section>

        {/* Actions */}
        <div className={styles.formActions}>
          <Link
            href="/blue-falcon-admin/manage-blog"
            className={styles.cancelButton}
          >
            Cancel
          </Link>

          <button
            className={`submit-btn ${styles.saveButton}`}
            type="button"
            onClick={handleSubmit}
            disabled={
              isLoading ||
              isBlogLoading ||
              (!BlogID && isMaxOrderLoading)
            }
          >
            {isLoading
              ? "Saving..."
              : BlogID
                ? "Save changes"
                : "Publish blog"}
          </button>
        </div>

      </div>
    </main>
  );
}
