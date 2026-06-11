/**
 * Frappe API Service
 * Handles communication with Frappe/ERPNext backend at midnightsun.in
 */

const BASE_URL = import.meta.env.DEV ? "" : "https://midnightsun.in";

export const frappeService = {
  async login(usr: string, pwd: string) {
    const body = new URLSearchParams();
    body.append("usr", usr);
    body.append("pwd", pwd);

    try {
      const response = await fetch(`${BASE_URL}/api/method/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: body.toString(),
        credentials: "include",
      });

      if (!response.ok) {
        if (response.status === 401)
          throw new Error("Invalid username or password");
        throw new Error(`Server error: ${response.status}`);
      }

      return await response.json();
    } catch (err: unknown) {
      console.error("Network/CORS error:", err);
      const message = err instanceof Error ? err.message : String(err);
      if (message.includes("Failed to fetch")) {
        throw new Error("CORS_ERROR");
      }
      throw err;
    }
  },

  async getMe() {
    try {
      const response = await fetch(
        `${BASE_URL}/api/method/frappe.auth.get_logged_user`,
        {
          method: "GET",
          credentials: "include",
        },
      );

      if (!response.ok) throw new Error("Session expired");
      const data = await response.json();
      return this.getDoc("User", data.message);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      if (message.includes("Failed to fetch")) throw new Error("CORS_ERROR");
      throw err;
    }
  },

  async getEmployeeByEmail(email: string) {
    try {
      const employees = await this.getList("Employee", { user_id: email }, [
        "*",
      ]);
      return employees && employees.length > 0 ? employees[0] : null;
    } catch (e) {
      return null;
    }
  },

  async getList(
    doctype: string,
    filters: Record<string, unknown> = {},
    fields: string[] = ["*"],
  ) {
    const params = new URLSearchParams({
      filters: JSON.stringify(filters),
      fields: JSON.stringify(fields),
      limit_page_length: "50",
    });

    const response = await fetch(
      `${BASE_URL}/api/resource/${doctype}?${params}`,
      {
        method: "GET",
        credentials: "include",
      },
    );

    if (!response.ok) throw new Error(`Fetch ${doctype} failed`);
    const data = await response.json();
    return data.data || [];
  },

  async getDoc(doctype: string, name: string) {
    const response = await fetch(
      `${BASE_URL}/api/resource/${doctype}/${name}`,
      {
        method: "GET",
        credentials: "include",
      },
    );

    if (!response.ok) throw new Error(`Fetch ${doctype} doc failed`);
    const data = await response.json();
    return data.data;
  },

  async punch(employeeId: string, logType: "IN" | "OUT" = "IN") {
    return this.createDoc("Employee Checkin", {
      employee: employeeId,
      log_type: logType,
      time: new Date().toISOString().replace("T", " ").split(".")[0],
      device_id: "MobileApp",
    });
  },

  async createDoc(doctype: string, data: Record<string, unknown>) {
    const response = await fetch(`${BASE_URL}/api/resource/${doctype}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      credentials: "include",
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(
        error._server_messages
          ? JSON.parse(error._server_messages)[0]
          : "Submit failed",
      );
    }
    return response.json();
  },

  async updateDoc(
    doctype: string,
    name: string,
    data: Record<string, unknown>,
  ) {
    const response = await fetch(
      `${BASE_URL}/api/resource/${doctype}/${name}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      },
    );
    if (!response.ok) throw new Error("Update failed");
    return response.json();
  },

  async logout() {
    await fetch(`${BASE_URL}/api/method/logout`, {
      method: "POST",
      credentials: "include",
    });
  },
};
