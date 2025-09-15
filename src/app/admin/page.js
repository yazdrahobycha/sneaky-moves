import AdminPanel from "@/app/admin/admin-panel";
import {createClient} from "@/lib/supabase/server";
import {redirect} from "next/navigation";

export default async function AdminPage() {
    const supabase = await createClient()

    const { data , error} = await supabase.from("tasks").select()
    const {data: { user }, error: userError} = await supabase.auth.getUser()

    if (error || userError) {
        redirect("/error")
    }

    if (user.id !== "92205bd0-d660-4fdb-977d-51f98b13b871") {
        redirect("/account")
    }

    return <AdminPanel taskList={data} />
}