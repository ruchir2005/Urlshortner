const { nanoid } = require("nanoid")

const supabase = require("../config/supabase")

async function shortenUrl(req, res) {
    try {
        const { url } = req.body

        if (!url) {
            return res.status(400).json({
                error: "URL is required"
            });
        }

        const shortCode = nanoid(7);

        const { data, error } = await supabase
            .from("urls")
            .insert([
                {
                    original_url: url,
                    short_code: shortCode
                }
            ])
            .select()
            .single();

        if (error) {
            throw error;
        }

        res.status(201).json({
            message: "Url shortened succesfully",
            shortUrl: `${process.env.BASE_URL}/${data.short_code}`,
            original_url: data.original_url

        });




    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Internal server error"

        });
    }

}

async function redirectUrl(req, res) {
    try {
        const { shortCode } = req.params;

        const { data, error } = await supabase
            .from("urls")
            .select("original_url")
            .eq("short_code", shortCode)
            .single();

        if (error || !data) {
            return res.status(404).json({
                error: "short Url not found"

            });


        }
        return res.redirect(302, data.original_url);

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            error: "Internal server error"
        })

    }
}
module.exports = { shortenUrl, redirectUrl };