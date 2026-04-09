import AdminTypes "../types/admin";

module {
  let ADMIN_USERNAME = "admin";
  let ADMIN_PASSWORD = "huebae2024";
  let ADMIN_TOKEN = "hb-admin-token-2024";

  public func login(username : Text, password : Text) : AdminTypes.AdminLoginResult {
    if (username == ADMIN_USERNAME and password == ADMIN_PASSWORD) {
      #ok ADMIN_TOKEN
    } else {
      #err "Invalid credentials"
    }
  };

  public func validateSession(token : Text) : Bool {
    token == ADMIN_TOKEN
  };
};
