"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";

import { useCheckLoginQuery } from "@/store/slices/authAPISlice";
import {
  useGetVendorByIdQuery,
  useSaveOrUpdateVendorMutation,
} from "@/store/slices/vendorAPISlice";
import { usePagePermission } from "../usePagePermission";
import styles from "../addup-page.module.css";

const createEmptyStore = () => ({
  VendorStoreID: "",
  VendorID: "",
  CountryID: "",
  StateID: "",
  CityID: "",
  LocationID: "",
  VendorStoreCode: "",
  VendorStoreName: "",
  VendorStoreEmailID: "",
  VendorStorePhoneNo: "",
  VendorFullAddress: "",
  VendorMapLink: "",
  VendorMapIframe: "",
  VendorStoreLatitude: "",
  VendorStoreLongitude: "",
  ActiveStatus: true,
});

const emptyVendor = {
  CountryID: "",
  StateID: "",
  CityID: "",
  LocationID: "",
  VendorCode: "",
  VendorName: "",
  VendorEmailID: "",
  VendorPhoneNo: "",
  VendorCompanyName: "",
  VendorFullAddress: "",
  VendorImage: "",
  VendorPanNo: "",
  IsVendorPanNoVerified: false,
  VendorAadhaarNo: "",
  IsVendorAadhaarNoVerified: false,
  VendorGSTNo: "",
  IsVendorGSTNoVerified: false,
  ActiveStatus: true,
};

export default function AddUpdateVendorPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const VendorID = searchParams.get("ID");

  const { data: checkData, isSuccess } = useCheckLoginQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });

  const pagePermission = usePagePermission(checkData);

  const {
    data: vendorResponse,
    isLoading: isVendorLoading,
    isError: vendorLoadError,
  } = useGetVendorByIdQuery(VendorID, {
    skip: !VendorID,
    refetchOnMountOrArgChange: true,
  });

  const [saveOrUpdateVendor, { isLoading }] = useSaveOrUpdateVendorMutation();

  const [vendorData, setVendorData] = useState(emptyVendor);
  const [vendorStores, setVendorStores] = useState([createEmptyStore()]);
  const [activeStoreIndex, setActiveStoreIndex] = useState(0);
  const [errors, setErrors] = useState({});
  const [storeErrors, setStoreErrors] = useState([]);

  useEffect(() => {
    if (isSuccess && !checkData?.loggedIn) {
      router.push("/blue-falcon-admin/login");
    }
  }, [isSuccess, checkData?.loggedIn, router]);

  useEffect(() => {
    if (checkData?.loggedIn && pagePermission.PageID !== 0) {
      const canEdit = VendorID ? pagePermission.CanWrite : pagePermission.CanAdd;

      if (canEdit !== 1) {
        toast.error(
          `You do not have permission to ${VendorID ? "edit" : "add"} vendors.`
        );
        router.push("/blue-falcon-admin/manage-vendor");
      }
    }
  }, [checkData, pagePermission, VendorID, router]);

  useEffect(() => {
    if (vendorResponse?.success && vendorResponse.data) {
      const vendor = vendorResponse.data;

      setVendorData({
        CountryID: vendor.CountryID ?? "",
        StateID: vendor.StateID ?? "",
        CityID: vendor.CityID ?? "",
        LocationID: vendor.LocationID ?? "",
        VendorCode: vendor.VendorCode || "",
        VendorName: vendor.VendorName || "",
        VendorEmailID: vendor.VendorEmailID || "",
        VendorPhoneNo: vendor.VendorPhoneNo || "",
        VendorCompanyName: vendor.VendorCompanyName || "",
        VendorFullAddress: vendor.VendorFullAddress || "",
        VendorImage: vendor.VendorImage || "",
        VendorPanNo: vendor.VendorPanNo || "",
        IsVendorPanNoVerified: Number(vendor.IsVendorPanNoVerified) === 1,
        VendorAadhaarNo: vendor.VendorAadhaarNo || "",
        IsVendorAadhaarNoVerified: Number(vendor.IsVendorAadhaarNoVerified) === 1,
        VendorGSTNo: vendor.VendorGSTNo || "",
        IsVendorGSTNoVerified: Number(vendor.IsVendorGSTNoVerified) === 1,
        ActiveStatus: Number(vendor.ActiveStatus) === 1,
      });

      const stores = Array.isArray(vendor.vendorStores) && vendor.vendorStores.length
        ? vendor.vendorStores.map((store) => ({
            VendorStoreID: store.VendorStoreID ?? "",
            VendorID: store.VendorID ?? vendor.VendorID,
            CountryID: store.CountryID ?? "",
            StateID: store.StateID ?? "",
            CityID: store.CityID ?? "",
            LocationID: store.LocationID ?? "",
            VendorStoreCode: store.VendorStoreCode || "",
            VendorStoreName: store.VendorStoreName || "",
            VendorStoreEmailID: store.VendorStoreEmailID || "",
            VendorStorePhoneNo: store.VendorStorePhoneNo || "",
            VendorFullAddress: store.VendorFullAddress || "",
            VendorMapLink: store.VendorMapLink || "",
            VendorMapIframe: store.VendorMapIframe || "",
            VendorStoreLatitude: store.VendorStoreLatitude || "",
            VendorStoreLongitude: store.VendorStoreLongitude || "",
            ActiveStatus: Number(store.ActiveStatus) === 1,
          }))
        : [createEmptyStore()];

      setVendorStores(stores);
      setActiveStoreIndex(0);
    }
  }, [vendorResponse]);

  const handleVendorChange = (field, value) => {
    setVendorData((previous) => ({
      ...previous,
      [field]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: "",
    }));
  };

  const handleStoreChange = (index, field, value) => {
    setVendorStores((previous) =>
      previous.map((store, currentIndex) =>
        currentIndex === index ? { ...store, [field]: value } : store
      )
    );

    setStoreErrors((previous) => {
      const next = [...previous];
      if (!next[index]) next[index] = {};
      next[index] = {
        ...next[index],
        [field]: "",
      };
      return next;
    });
  };

  const addStore = () => {
    const newStore = createEmptyStore();
    setVendorStores((previous) => [...previous, newStore]);
    setActiveStoreIndex(vendorStores.length);
  };

  const removeStore = (index) => {
    if (vendorStores.length <= 1) {
      setVendorStores([createEmptyStore()]);
      setActiveStoreIndex(0);
      return;
    }

    const nextStores = vendorStores.filter((_, currentIndex) => currentIndex !== index);
    setVendorStores(nextStores);
    setActiveStoreIndex((previous) => Math.max(0, Math.min(previous, nextStores.length - 1)));
  };

  const activeStore = vendorStores[activeStoreIndex] || vendorStores[0] || createEmptyStore();

  const validateVendor = () => {
    const nextErrors = {};

    if (!String(vendorData.VendorName || "").trim()) {
      nextErrors.VendorName = "Vendor name is required.";
    }

    if (!String(vendorData.VendorEmailID || "").trim()) {
      nextErrors.VendorEmailID = "Vendor email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(vendorData.VendorEmailID)) {
      nextErrors.VendorEmailID = "Please enter a valid vendor email.";
    }

    if (!String(vendorData.VendorPhoneNo || "").trim()) {
      nextErrors.VendorPhoneNo = "Vendor phone number is required.";
    } else if (String(vendorData.VendorPhoneNo).replace(/\D/g, "").length < 10) {
      nextErrors.VendorPhoneNo = "Vendor phone number must contain at least 10 digits.";
    }

    if (!String(vendorData.VendorCompanyName || "").trim()) {
      nextErrors.VendorCompanyName = "Vendor company name is required.";
    }

    if (!String(vendorData.VendorFullAddress || "").trim()) {
      nextErrors.VendorFullAddress = "Vendor address is required.";
    }

    return nextErrors;
  };

  const validateStore = (store) => {
    const nextErrors = {};

    if (!String(store.VendorStoreName || "").trim()) {
      nextErrors.VendorStoreName = "Store name is required.";
    }

    if (!String(store.VendorStoreEmailID || "").trim()) {
      nextErrors.VendorStoreEmailID = "Store email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(store.VendorStoreEmailID)) {
      nextErrors.VendorStoreEmailID = "Please enter a valid store email.";
    }

    if (!String(store.VendorStorePhoneNo || "").trim()) {
      nextErrors.VendorStorePhoneNo = "Store phone number is required.";
    } else if (String(store.VendorStorePhoneNo).replace(/\D/g, "").length < 10) {
      nextErrors.VendorStorePhoneNo = "Store phone number must contain at least 10 digits.";
    }

    if (!String(store.VendorFullAddress || "").trim()) {
      nextErrors.VendorFullAddress = "Store address is required.";
    }

    if (!String(store.VendorMapLink || "").trim()) {
      nextErrors.VendorMapLink = "Store map link is required.";
    }

    if (!String(store.VendorMapIframe || "").trim()) {
      nextErrors.VendorMapIframe = "Store map iframe is required.";
    }

    return nextErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const vendorValidation = validateVendor();
    const nextStoreErrors = vendorStores.map((store) => validateStore(store));

    setErrors(vendorValidation);
    setStoreErrors(nextStoreErrors);

    if (Object.keys(vendorValidation).length > 0 || nextStoreErrors.some((item) => Object.keys(item).length > 0)) {
      toast.error("Please complete all required vendor and store fields.");
      return;
    }

    const payload = {
      ...(VendorID ? { VendorID: Number(VendorID) } : {}),
      CountryID: vendorData.CountryID ? Number(vendorData.CountryID) : null,
      StateID: vendorData.StateID ? Number(vendorData.StateID) : null,
      CityID: vendorData.CityID ? Number(vendorData.CityID) : null,
      LocationID: vendorData.LocationID ? Number(vendorData.LocationID) : null,
      VendorCode: String(vendorData.VendorCode || "").trim() || `V-${Date.now().toString().slice(-8)}`,
      VendorName: String(vendorData.VendorName || "").trim(),
      VendorEmailID: String(vendorData.VendorEmailID || "").trim(),
      VendorPhoneNo: String(vendorData.VendorPhoneNo || "").trim(),
      VendorCompanyName: String(vendorData.VendorCompanyName || "").trim(),
      VendorFullAddress: String(vendorData.VendorFullAddress || "").trim(),
      VendorImage: String(vendorData.VendorImage || "").trim(),
      VendorPanNo: String(vendorData.VendorPanNo || "").trim(),
      IsVendorPanNoVerified: vendorData.IsVendorPanNoVerified ? 1 : 0,
      VendorAadhaarNo: String(vendorData.VendorAadhaarNo || "").trim(),
      IsVendorAadhaarNoVerified: vendorData.IsVendorAadhaarNoVerified ? 1 : 0,
      VendorGSTNo: String(vendorData.VendorGSTNo || "").trim(),
      IsVendorGSTNoVerified: vendorData.IsVendorGSTNoVerified ? 1 : 0,
      ActiveStatus: vendorData.ActiveStatus ? 1 : 0,
      CreateBy: checkData?.user?.FullName || checkData?.user?.UserName || checkData?.user?.Name || "Admin Panel",
      UpdatedBy: checkData?.user?.FullName || checkData?.user?.UserName || checkData?.user?.Name || "Admin Panel",
      vendorStores: vendorStores.map((store) => ({
        ...store,
        VendorStoreCode: String(store.VendorStoreCode || "").trim() || `VS-${Date.now().toString().slice(-8)}`,
        VendorStoreName: String(store.VendorStoreName || "").trim(),
        VendorStoreEmailID: String(store.VendorStoreEmailID || "").trim(),
        VendorStorePhoneNo: String(store.VendorStorePhoneNo || "").trim(),
        VendorFullAddress: String(store.VendorFullAddress || "").trim(),
        VendorMapLink: String(store.VendorMapLink || "").trim(),
        VendorMapIframe: String(store.VendorMapIframe || "").trim(),
        VendorStoreLatitude: String(store.VendorStoreLatitude || "").trim(),
        VendorStoreLongitude: String(store.VendorStoreLongitude || "").trim(),
        CountryID: store.CountryID ? Number(store.CountryID) : null,
        StateID: store.StateID ? Number(store.StateID) : null,
        CityID: store.CityID ? Number(store.CityID) : null,
        LocationID: store.LocationID ? Number(store.LocationID) : null,
        ActiveStatus: store.ActiveStatus ? 1 : 0,
      })),
    };

    try {
      const response = await saveOrUpdateVendor(payload).unwrap();

      if (!response.success) {
        toast.error(response.message || "Could not save vendor.");
        return;
      }

      toast.success(
        response.message ||
          (VendorID ? "Vendor updated successfully." : "Vendor created successfully.")
      );

      router.push("/blue-falcon-admin/manage-vendor");
    } catch (error) {
      toast.error(error?.data?.message || "Could not save vendor.");
    }
  };

  return (
    <main className={styles.page}>
      <section className={styles.panel}>
        <div className={styles.header}>
          <div>
            <h1>{VendorID ? "Update Vendor" : "Add Vendor"}</h1>
            <p>Manage vendor details and associated store locations.</p>
          </div>

          <Link className={styles.backButton} href="/blue-falcon-admin/manage-vendor">
            Back to Vendors
          </Link>
        </div>

        {vendorLoadError && (
          <p className={styles.loadError}>
            Unable to load this vendor. It may have been deleted.
          </p>
        )}

        {isVendorLoading && VendorID && <p>Loading vendor details...</p>}

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <div className={styles.field}>
            <label htmlFor="vendorCode">Vendor Code</label>
            <input
              id="vendorCode"
              value={vendorData.VendorCode}
              onChange={(event) => handleVendorChange("VendorCode", event.target.value)}
              placeholder="Enter vendor code"
              maxLength={255}
            />
          </div>

          <div className={styles.formRow}>
            <div className={styles.field}>
              <label htmlFor="vendorName">Vendor Name*</label>
              <input
                id="vendorName"
                value={vendorData.VendorName}
                onChange={(event) => handleVendorChange("VendorName", event.target.value)}
                placeholder="Enter vendor name"
              />
              {errors.VendorName && <span className={styles.error}>{errors.VendorName}</span>}
            </div>

            <div className={styles.field}>
              <label htmlFor="vendorCompanyName">Company Name*</label>
              <input
                id="vendorCompanyName"
                value={vendorData.VendorCompanyName}
                onChange={(event) => handleVendorChange("VendorCompanyName", event.target.value)}
                placeholder="Enter company name"
              />
              {errors.VendorCompanyName && (
                <span className={styles.error}>{errors.VendorCompanyName}</span>
              )}
            </div>
          </div>

          <div className={styles.formRow}>
            <div className={styles.field}>
              <label htmlFor="vendorEmailID">Email*</label>
              <input
                id="vendorEmailID"
                type="email"
                value={vendorData.VendorEmailID}
                onChange={(event) => handleVendorChange("VendorEmailID", event.target.value)}
                placeholder="vendor@example.com"
              />
              {errors.VendorEmailID && (
                <span className={styles.error}>{errors.VendorEmailID}</span>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="vendorPhoneNo">Phone Number*</label>
              <input
                id="vendorPhoneNo"
                value={vendorData.VendorPhoneNo}
                onChange={(event) => handleVendorChange("VendorPhoneNo", event.target.value)}
                placeholder="Enter phone number"
              />
              {errors.VendorPhoneNo && (
                <span className={styles.error}>{errors.VendorPhoneNo}</span>
              )}
            </div>
          </div>

          <div className={styles.formRow}>
            <div className={styles.field}>
              <label htmlFor="vendorPanNo">PAN Number</label>
              <input
                id="vendorPanNo"
                value={vendorData.VendorPanNo}
                onChange={(event) => handleVendorChange("VendorPanNo", event.target.value)}
                placeholder="Enter PAN number"
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="vendorGSTNo">GST Number</label>
              <input
                id="vendorGSTNo"
                value={vendorData.VendorGSTNo}
                onChange={(event) => handleVendorChange("VendorGSTNo", event.target.value)}
                placeholder="Enter GST number"
              />
            </div>
          </div>

          <div className={styles.formRow}>
            <div className={styles.field}>
              <label htmlFor="vendorAadhaarNo">Aadhaar Number</label>
              <input
                id="vendorAadhaarNo"
                value={vendorData.VendorAadhaarNo}
                onChange={(event) => handleVendorChange("VendorAadhaarNo", event.target.value)}
                placeholder="Enter Aadhaar number"
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="vendorImage">Vendor Image URL</label>
              <input
                id="vendorImage"
                value={vendorData.VendorImage}
                onChange={(event) => handleVendorChange("VendorImage", event.target.value)}
                placeholder="https://example.com/vendor-image.jpg"
              />
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="vendorFullAddress">Address*</label>
            <textarea
              id="vendorFullAddress"
              value={vendorData.VendorFullAddress}
              onChange={(event) => handleVendorChange("VendorFullAddress", event.target.value)}
              placeholder="Enter complete vendor address"
            />
            {errors.VendorFullAddress && (
              <span className={styles.error}>{errors.VendorFullAddress}</span>
            )}
          </div>

          <div className={styles.row}>
            <label className={styles.status}>
              <input
                type="checkbox"
                checked={vendorData.ActiveStatus}
                onChange={(event) => handleVendorChange("ActiveStatus", event.target.checked)}
              />
              Active
            </label>
          </div>

          <div className={styles.storeSection}>
            <div className={styles.storeHeaderRow}>
              <div>
                <h2>Vendor Stores</h2>
                <p>Manage all store information for this vendor.</p>
              </div>
              <button type="button" className={styles.primaryButton} onClick={addStore}>
                + Add Store
              </button>
            </div>

            <div className={styles.storeTabs}>
              {vendorStores.map((store, index) => (
                <button
                  type="button"
                  key={`store-tab-${index}`}
                  className={`${styles.storeTab} ${activeStoreIndex === index ? styles.storeTabActive : ""}`}
                  onClick={() => setActiveStoreIndex(index)}
                >
                  Store {index + 1}
                </button>
              ))}
            </div>

            <div className={styles.storeCard}>
              <div className={styles.storeActionsInline}>
                <button type="button" className={styles.smallSecondaryButton} onClick={() => setActiveStoreIndex(0)}>
                  Select First
                </button>
                {vendorStores.length > 1 && (
                  <button type="button" className={styles.dangerButton} onClick={() => removeStore(activeStoreIndex)}>
                    Remove Store
                  </button>
                )}
              </div>

              <div className={styles.formRow}>
                <div className={styles.field}>
                  <label htmlFor="storeCode">Store Code</label>
                  <input
                    id="storeCode"
                    value={activeStore.VendorStoreCode}
                    onChange={(event) => handleStoreChange(activeStoreIndex, "VendorStoreCode", event.target.value)}
                    placeholder="Enter store code"
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="storeName">Store Name*</label>
                  <input
                    id="storeName"
                    value={activeStore.VendorStoreName}
                    onChange={(event) => handleStoreChange(activeStoreIndex, "VendorStoreName", event.target.value)}
                    placeholder="Enter store name"
                  />
                  {storeErrors[activeStoreIndex]?.VendorStoreName && (
                    <span className={styles.error}>{storeErrors[activeStoreIndex].VendorStoreName}</span>
                  )}
                </div>
              </div>

              <div className={styles.formRow}>
                <div className={styles.field}>
                  <label htmlFor="storeEmail">Store Email*</label>
                  <input
                    id="storeEmail"
                    type="email"
                    value={activeStore.VendorStoreEmailID}
                    onChange={(event) => handleStoreChange(activeStoreIndex, "VendorStoreEmailID", event.target.value)}
                    placeholder="store@example.com"
                  />
                  {storeErrors[activeStoreIndex]?.VendorStoreEmailID && (
                    <span className={styles.error}>{storeErrors[activeStoreIndex].VendorStoreEmailID}</span>
                  )}
                </div>

                <div className={styles.field}>
                  <label htmlFor="storePhone">Store Phone Number*</label>
                  <input
                    id="storePhone"
                    value={activeStore.VendorStorePhoneNo}
                    onChange={(event) => handleStoreChange(activeStoreIndex, "VendorStorePhoneNo", event.target.value)}
                    placeholder="Enter store phone number"
                  />
                  {storeErrors[activeStoreIndex]?.VendorStorePhoneNo && (
                    <span className={styles.error}>{storeErrors[activeStoreIndex].VendorStorePhoneNo}</span>
                  )}
                </div>
              </div>

              <div className={styles.formRow}>
                <div className={styles.field}>
                  <label htmlFor="storeLatitude">Latitude</label>
                  <input
                    id="storeLatitude"
                    value={activeStore.VendorStoreLatitude}
                    onChange={(event) => handleStoreChange(activeStoreIndex, "VendorStoreLatitude", event.target.value)}
                    placeholder="e.g. 28.6139"
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="storeLongitude">Longitude</label>
                  <input
                    id="storeLongitude"
                    value={activeStore.VendorStoreLongitude}
                    onChange={(event) => handleStoreChange(activeStoreIndex, "VendorStoreLongitude", event.target.value)}
                    placeholder="e.g. 77.2090"
                  />
                </div>
              </div>

              <div className={styles.field}>
                <label htmlFor="storeAddress">Store Address*</label>
                <textarea
                  id="storeAddress"
                  value={activeStore.VendorFullAddress}
                  onChange={(event) => handleStoreChange(activeStoreIndex, "VendorFullAddress", event.target.value)}
                  placeholder="Enter full store address"
                />
                {storeErrors[activeStoreIndex]?.VendorFullAddress && (
                  <span className={styles.error}>{storeErrors[activeStoreIndex].VendorFullAddress}</span>
                )}
              </div>

              <div className={styles.field}>
                <label htmlFor="storeMapLink">Map Link*</label>
                <input
                  id="storeMapLink"
                  value={activeStore.VendorMapLink}
                  onChange={(event) => handleStoreChange(activeStoreIndex, "VendorMapLink", event.target.value)}
                  placeholder="https://maps.google.com/..."
                />
                {storeErrors[activeStoreIndex]?.VendorMapLink && (
                  <span className={styles.error}>{storeErrors[activeStoreIndex].VendorMapLink}</span>
                )}
              </div>

              <div className={styles.field}>
                <label htmlFor="storeMapIframe">Map Iframe*</label>
                <textarea
                  id="storeMapIframe"
                  value={activeStore.VendorMapIframe}
                  onChange={(event) => handleStoreChange(activeStoreIndex, "VendorMapIframe", event.target.value)}
                  placeholder="Paste Google Maps iframe HTML"
                />
                {storeErrors[activeStoreIndex]?.VendorMapIframe && (
                  <span className={styles.error}>{storeErrors[activeStoreIndex].VendorMapIframe}</span>
                )}
              </div>

              <div className={styles.row}>
                <label className={styles.status}>
                  <input
                    type="checkbox"
                    checked={activeStore.ActiveStatus}
                    onChange={(event) =>
                      handleStoreChange(activeStoreIndex, "ActiveStatus", event.target.checked)
                    }
                  />
                  Store Active
                </label>
              </div>
            </div>

            <div className={styles.storeListTableWrap}>
              <table className={styles.storeListTable}>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Store Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {vendorStores.map((store, index) => (
                    <tr key={`store-row-${index}`}>
                      <td>{index + 1}</td>
                      <td>{store.VendorStoreName || `Store ${index + 1}`}</td>
                      <td>{store.VendorStoreEmailID || "-"}</td>
                      <td>{store.VendorStorePhoneNo || "-"}</td>
                      <td>
                        <span className={`${styles.statusBadge} ${store.ActiveStatus ? styles.active : styles.inactive}`}>
                          {store.ActiveStatus ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td>
                        <div className={styles.inlineActions}>
                          <button type="button" className={styles.tableActionButton} onClick={() => setActiveStoreIndex(index)}>
                            Edit
                          </button>
                          {vendorStores.length > 1 && (
                            <button type="button" className={styles.tableDangerButton} onClick={() => removeStore(index)}>
                              Delete
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className={styles.formActions}>
            <Link className={styles.cancelButton} href="/blue-falcon-admin/manage-vendor">
              Cancel
            </Link>
            <button className={styles.submitButton} type="submit" disabled={isLoading}>
              {isLoading ? "Saving..." : VendorID ? "Update Vendor" : "Save Vendor"}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
