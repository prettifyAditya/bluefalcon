const express = require("express");
const router = express.Router();
const blogController = require("../API/blogController");
const verifyToken = require("../middleware/verifyToken");
const upload = require("../middleware/upload");

router.get("/all-blogs", verifyToken, blogController.getAllBlogs);
router.get("/fill-blog-data", verifyToken, blogController.getBlogById);
router.get("/max-display-order", verifyToken, blogController.getMaxDisplayOrder);
router.post(
    "/save-or-update-blog",
    verifyToken,
    upload.fields([
        { name: "BlogImage", maxCount: 1 },
        { name: "BlogBannerImage", maxCount: 1 },
    ]),
    blogController.saveOrUpdateBlog
);
router.patch("/update-active-status", verifyToken, blogController.updateActiveStatus);
router.delete("/delete-blog/:BlogID", verifyToken, blogController.deleteBlog);
router.patch("/update-display-orders", verifyToken, blogController.updateBlogDisplayOrders);

module.exports = router;