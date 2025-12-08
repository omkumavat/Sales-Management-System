import { getCustomers,getStats,fetchFilterOptions } from "../Services/loadDataPage.js";
export const fetchCustomers = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = 10;
        // const search = req.query.search || "";

        const result = await getCustomers(page, limit);

        res.json({
            success: true,
            ...result
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
}



export const fetchStatsData = async (req, res) => {
    try {

        const result = await getStats();

        res.json({
            success: true,
            ...result
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
}


export const getFilterOptions = async (req, res) => {
   try {

       const options = await fetchFilterOptions();

        res.json({
            success: true,
            ...options
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};