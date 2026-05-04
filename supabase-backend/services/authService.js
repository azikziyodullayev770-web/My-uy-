/**
 * Service for authentication logic using Supabase Auth.
 */
export const authService = {
  async signUp(client, { email, password, name, phone }) {
    const { data, error } = await client.auth.signUp({
      email,
      password,
      options: {
        data: { name, phone }
      }
    });
    
    if (error) throw new Error(`AUTH_SIGNUP_FAILED: ${error.message}`);
    return data;
  },

  async signIn(client, { email, password }) {
    const { data, error } = await client.auth.signInWithPassword({
      email,
      password
    });
    
    if (error) throw new Error(`AUTH_SIGNIN_FAILED: ${error.message}`);
    return data;
  },

  async getSessionUser(client) {
    const { data: { user }, error } = await client.auth.getUser();
    if (error) throw new Error(`AUTH_GET_USER_FAILED: ${error.message}`);
    return user;
  },

  async signOut(client) {
    const { error } = await client.auth.signOut();
    if (error) throw new Error(`AUTH_SIGNOUT_FAILED: ${error.message}`);
    return true;
  }
};
