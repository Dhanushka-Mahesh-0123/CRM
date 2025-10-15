import db from "../config/db.js";


export const getAllProducts = (req, res) => {
  const q = `
select * from companyProductAndService where type="product" and availability =1;
  `;
  db.query(q, (err, data) => {
    if (err) return res.status(500).send("Error fetching products");
    return res.status(200).json({ products: data });
  });
};