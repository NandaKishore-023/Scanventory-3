async function login(email, password) {
  const { error } = await supabaseClient.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    alert(error.message);
  } else {
    window.location.href = "index.html";
  }
}

async function logout() {
  await supabaseClient.auth.signOut();
  window.location.href = "login.html";
}

async function protectPage() {
  const { data: { user } } = await supabaseClient.auth.getUser();
  if (!user) {
    window.location.href = "login.html";
  }
}





async function getUserRole() {
    const { data: { user } } = await supabaseClient.auth.getUser();
    if (!user) return null;
    
    const { data } = await supabaseClient
        .from('user_profiles')
        .select('role')
        .eq('id', user.id)
        .single();
    
    return data?.role;
}

async function requireOwner() {
    const role = await getUserRole();
    if (role !== 'owner') {
        window.location.href = 'index.html';
        alert('Access denied. Owner privileges required.');
    }
}