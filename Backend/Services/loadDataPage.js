import { supabase } from "../Database/database.js";

export async function getCustomers(page = 1, limit = 10, search = "") {
    if (!supabase) throw new Error("Supabase not initialized");

    const offset = (page - 1) * limit;

    let query = supabase
        .from("customers")
        .select("*", { count: "exact" }) 
        .range(offset, offset + limit - 1);

    if (search) {
        const isNumber = /^[0-9]+$/.test(search);

        if (isNumber) {
            query = query.ilike("phone_number", `%${search}%`);
        } else {
            query = query.ilike("customer_name", `%${search}%`);
        }
    }

    const { data, error, count } = await query;

    if (error) throw error;

    return {
        page,
        limit,
        total: count,
        totalPages: Math.ceil(count / limit),
        records: data
    };
}

export const getStats = async () => {
    try {
        const { data, error } = await supabase
            .from('customers') // your table name
            .select(`
        Quantity,
        "Total Amount",
        "Final Amount"
      `);

        if (error) throw error;

        let totalUnits = 0;
        let totalRevenue = 0;
        let totalDiscount = 0;

        data.forEach(row => {
            totalUnits += row.Quantity;
            totalRevenue += row["Final Amount"];
            totalDiscount += row["Total Amount"] - row["Final Amount"];
        });

        return { totalUnits, totalRevenue, totalDiscount };

    } catch (err) {
        console.error('Error fetching stats:', err);
        return { totalUnits: 0, totalRevenue: 0, totalDiscount: 0 };
    }
};

export const fetchFilterOptions = async () => {
  try {
    // Use exact column names, quoted if they have spaces
    const columns = ['"Customer Region"', 'Gender', '"Product Category"', 'Tags', '"Payment Method"','"Date"'];
    const options = {};

    for (const col of columns) {
      const { data, error } = await supabase
        .from('customers')       // Make sure table name is correct
        .select(col)
        .neq(col, null);

      if (error) throw error;

      // Remove quotes for JS key
      const key = col.replace(/"/g, '');
      options[key] = [...new Set(data.map(d => d[key]))];
    }

    return options;
  } catch (err) {
    console.error(err);
    return {};
  }
};

