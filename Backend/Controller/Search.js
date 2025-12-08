import { searchCustomers } from "../Services/Search.js";

export const searchCustomersController = async (req, res) => {
    try {


        const { page, search, sort, ...filters } = req.query;

        const result = await searchCustomers({
            page: Number(page) || 1,
            search: search || "",
            sort: sort || "",
            filters
        });

        console.log(result);
        

        res.json({
            success: true,
            totalPages: result.totalPages,
            records: result.records,
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message,
        });
    }
}
