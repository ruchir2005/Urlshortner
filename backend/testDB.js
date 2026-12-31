require("dotenv").config();

const supabase = require("./config/supabase");

async function testConnection() {
    const { data, error } = await supabase
        .from("urls")
        .select("*");

    if (error) {
        console.error("Database error:", error.message);
        return;
    }

    console.log("Supabase connected!");
    console.log("URL records:", data);
}

testConnection();