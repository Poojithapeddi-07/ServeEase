// Mobile menu toggle
function toggleMobileMenu(){
  document.querySelector('.nav').classList.toggle('mobile-open');
}

// Smooth anchor scrolling already enabled by CSS; but also handle all internal anchors
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    e.preventDefault();
    const id = a.getAttribute('href');
    if(!id || id === '#') return;
    const el = document.querySelector(id);
    if(el) el.scrollIntoView({behavior:'smooth', block:'start'});
  });
});

// Search handler on home
function handleSearch(e){
  e.preventDefault();
  const q = document.getElementById('search-input').value.trim();
  const city = document.getElementById('city').value;
  if(!q){ alert('Please enter a service to search.'); return; }
  // Simulate navigation to categories and filtered search (real app would pass params)
  alert(`Searching for "${q}" in ${city || 'your area'}.\nRedirecting to categories...`);
  window.location.href = 'categories.html';
}

// Simple form handlers (demo-only)
function handleProviderSignup(e){
  e.preventDefault();
  const name = document.getElementById('prov-name').value || 'Provider';
  alert(`Thanks ${name}! Your provider request was received. We'll contact you soon.`);
  window.location.href = 'join.html';
}
function handleSignin(e){
  e.preventDefault();
  alert('Signed in (demo). Redirecting to Home.');
  window.location.href = 'index.html';
}
function handleJoin(e){
  e.preventDefault();
  const name = document.getElementById('join-name').value || 'User';
  alert(`Welcome ${name}! Account created (demo).`);
  window.location.href = 'index.html';
}

// provider signup form binding (in case user presses Enter)
document.addEventListener('submit', function(evt){
  // forms already have onsubmit attributes; this is just a catch-all
});
