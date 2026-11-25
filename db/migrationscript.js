const { mstStaticData } = require("./schema/staticData.schema");
const { mstUserData } = require("./schema/userData.schema");
const { mstUserPagesPermissions } = require("./schema/userPagesPermissions.schema");
const { mstContactUs } = require("./schema/contactUs.schema");


const { mstBlogData } = require("./schema/blog.schema");

//Location
const { mstcountry } = require("./schema/country.schema");
const { mststate } = require("./schema/state.schema");
const { mstcity } = require("./schema/city.schema");
const { mstlocation } = require("./schema/location.schema");
const { mstVendorData } = require("./schema/vendor.schema");
const { mstVendorStoreData } = require("./schema/vendorStore.schema");

module.exports = {
  mstStaticData,
  mstUserData,
  mstUserPagesPermissions,
  mstContactUs,
  mstBlogData,
  mstcountry,
  mststate,
  mstcity,
  mstlocation,
  mstVendorData,
  mstVendorStoreData,
};