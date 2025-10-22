import { Router } from "express";
import { getAll } from "../controllers/servers.js";
const router = Router();

router.get("/api", (req, res) => {
  console.log(req.requestTime);
  res.json({ test: 42 });
});

router.get("/api/servers", getAll);

// module.exports = router;
export default router;
