/* =========================================================
   QUICKSHOW — CORE APPLICATION LOGIC
   Vanilla JS — no frameworks, no backend
   ========================================================= */

/* ---------------------------------------------------------
   1. DATA LAYER — Movie database (mock, replace with API later)
   --------------------------------------------------------- */
const nowShowingMovies = [
  {
    id: 1, title: "Avengers: Endgame", genre: "Action / Sci-Fi", duration: "3h 1m",
    rating: 9.0, language: "English", price: 250,
    poster: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    overview: "The Avengers assemble once more to undo Thanos's snap and save half of all life in the universe.",
    cast: "Robert Downey Jr., Chris Evans, Scarlett Johansson", director: "Anthony & Joe Russo"
  },
  {
    id: 2, title: "Interstellar", genre: "Sci-Fi / Drama", duration: "2h 49m",
    rating: 8.8, language: "English", price: 220,
    poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    overview: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    cast: "Matthew McConaughey, Anne Hathaway, Jessica Chastain", director: "Christopher Nolan"
  },
  {
    id: 3, title: "KGF: Chapter 2", genre: "Action / Drama", duration: "2h 48m",
    rating: 8.4, language: "Kannada", price: 200,
    poster: "https://image.tmdb.org/t/p/w500/rwBwLLwLoNQEHFPDWcLjUtjPNi.jpg",
    overview: "Rocky takes control of the Kolar Gold Fields and rises as a feared force, but new enemies threaten his empire.",
    cast: "Yash, Sanjay Dutt, Raveena Tandon", director: "Prashanth Neel"
  },
  {
    id: 4, title: "Pushpa: The Rise", genre: "Action / Drama", duration: "2h 59m",
    rating: 7.6, language: "Telugu", price: 200,
    poster: "https://image.tmdb.org/t/p/w500/lUVqVyKfP1U2bNqfJF4OplrAGfB.jpg",
    overview: "A red sandalwood smuggler rises through the ranks of a criminal syndicate using sheer dominance and cunning.",
    cast: "Allu Arjun, Rashmika Mandanna, Fahadh Faasil", director: "Sukumar"
  },
  {
    id: 5, title: "Leo", genre: "Action / Thriller", duration: "2h 44m",
    rating: 7.2, language: "Tamil", price: 220,
    poster: "https://image.tmdb.org/t/p/w500/jU2D6V5gTtZmqzpcXKAjFmShr0a.jpg",
    overview: "A mild-mannered cafe owner's past comes back to haunt him when his violent history catches up with him.",
    cast: "Vijay, Sanjay Dutt, Trisha", director: "Lokesh Kanagaraj"
  },
  {
    id: 6, title: "RRR", genre: "Action / Period Drama", duration: "3h 7m",
    rating: 8.9, language: "Telugu", price: 230,
    poster: "https://image.tmdb.org/t/p/w500/nEjPbeKkmgN9w1HiLqAk1cgyL5U.jpg",
    overview: "A fictional story about two legendary revolutionaries and their journey away from home before they began fighting for their country.",
    cast: "N.T. Rama Rao Jr., Ram Charan, Alia Bhatt", director: "S.S. Rajamouli"
  }
];

const comingSoonMovies = [
  { id: 101, title: "Dune: Part Three", genre: "Sci-Fi", releaseDate: "12 Sep 2026", poster: "https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg" },
  { id: 102, title: "Mission Impossible: Reckoning", genre: "Action", releaseDate: "28 Aug 2026", poster: "https://image.tmdb.org/t/p/w500/NNxYkU70HPurnNCSiCjYAmacwm.jpg" },
  { id: 103, title: "Kalki 2898 AD: Part 2", genre: "Sci-Fi / Mythology", releaseDate: "15 Oct 2026", poster: "https://image.tmdb.org/t/p/w500/hDoEMc2QGOXFYxKKuyaPNzpZ8VK.jpg" },
  { id: 104, title: "Avatar 3", genre: "Sci-Fi / Fantasy", releaseDate: "19 Dec 2026", poster: "https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg" }
];

const offersData = [
  { title: "50% Cashback", desc: "Get 50% cashback up to ₹100 on your first booking via UPI." },
  { title: "Buy 1 Get 1 Free", desc: "Valid on weekday shows before 6 PM. Applicable on standard seats." },
  { title: "Student Special", desc: "Flat ₹75 off for students with valid college ID on all shows." },
  { title: "Weekend Combo", desc: "Get a free popcorn combo on bookings above ₹500 this weekend." }
];

const reviewsData = [
  { name: "Arjun K.", rating: 5, text: "Booking was super smooth, seat selection UI feels premium. Loved it!" },
  { name: "Priya S.", rating: 4, text: "Great offers section, saved a lot on my Avengers booking." },
  { name: "Ramesh V.", rating: 5, text: "The seat layout with VIP/Premium tags is exactly like real theatres." },
  { name: "Divya M.", rating: 4, text: "Fast, clean, and the payment screen looks very professional." }
];

/* ---------------------------------------------------------
   2. STATE MANAGEMENT
   --------------------------------------------------------- */
const state = {
  currentMovie: null,
  selectedSeats: [],     // array of seat ids e.g. "C5"
  seatPrices: {},        // map seatId -> price
  occupiedSeats: [],     // randomly generated occupied seats per booking
  reminders: new Set(),  // movie ids with reminders set
  heroIndex: 0
};

/* ---------------------------------------------------------
   3. UTILITY FUNCTIONS
   --------------------------------------------------------- */
function showToast(message, type = "default") {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

function openModal(id) {
  document.getElementById(id).classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModal(id) {
  document.getElementById(id).classList.remove("active");
  document.body.style.overflow = "";
}

function formatCurrency(amount) {
  return "₹" + amount.toLocaleString("en-IN");
}

/* ---------------------------------------------------------
   4. LOADER — hide after page assets ready
   --------------------------------------------------------- */
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader").classList.add("hidden");
  }, 600);
});

/* ---------------------------------------------------------
   5. HERO SLIDESHOW
   --------------------------------------------------------- */
function initHero() {
  const slidesContainer = document.getElementById("heroSlides");
  const dotsContainer = document.getElementById("heroDots");
  const featured = nowShowingMovies.slice(0, 4);

  featured.forEach((movie, i) => {
    const slide = document.createElement("div");
    slide.className = "hero-slide" + (i === 0 ? " active" : "");
    slide.style.backgroundImage = `url(${movie.poster})`;
    slidesContainer.appendChild(slide);

    const dot = document.createElement("div");
    dot.className = "hero-dot" + (i === 0 ? " active" : "");
    dot.addEventListener("click", () => setHeroSlide(i));
    dotsContainer.appendChild(dot);
  });

  function setHeroSlide(index) {
    state.heroIndex = index;
    document.querySelectorAll(".hero-slide").forEach((s, i) => s.classList.toggle("active", i === index));
    document.querySelectorAll(".hero-dot").forEach((d, i) => d.classList.toggle("active", i === index));
    const movie = featured[index];
    document.getElementById("heroTitle").textContent = movie.title;
    document.getElementById("heroDesc").textContent = movie.overview;
    document.getElementById("heroMeta").innerHTML =
      `<span>⭐ ${movie.rating}</span><span>${movie.duration}</span><span>${movie.genre}</span>`;
    document.getElementById("heroBookBtn").dataset.movieId = movie.id;
  }

  document.getElementById("heroBookBtn").dataset.movieId = featured[0].id;

  // Auto slideshow every 5 seconds
  setInterval(() => {
    const next = (state.heroIndex + 1) % featured.length;
    setHeroSlide(next);
  }, 5000);
}

/* ---------------------------------------------------------
   6. RENDER MOVIE CARDS
   --------------------------------------------------------- */
function renderNowShowing(list = nowShowingMovies) {
  const grid = document.getElementById("nowShowingGrid");
  grid.innerHTML = "";

  if (list.length === 0) {
    grid.innerHTML = `<p style="color:var(--text-muted)">No movies match your search.</p>`;
    return;
  }

  list.forEach(movie => {
    const card = document.createElement("div");
    card.className = "movie-card";
    card.innerHTML = `
      <div class="movie-poster">
        <img src="${movie.poster}" alt="${movie.title}">
        <span class="movie-rating-badge">⭐ ${movie.rating}</span>
      </div>
      <div class="movie-info">
        <h3>${movie.title}</h3>
        <div class="meta-row">
          <span>${movie.genre}</span><span>${movie.duration}</span><span>${movie.language}</span>
        </div>
        <button class="book-btn" data-id="${movie.id}">Book Tickets</button>
      </div>
    `;
    // Clicking the card (not the button) opens details modal
    card.querySelector(".movie-poster").addEventListener("click", () => openMovieDetails(movie.id));
    card.querySelector("h3").addEventListener("click", () => openMovieDetails(movie.id));
    card.querySelector(".book-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      openSeatBooking(movie.id);
    });
    grid.appendChild(card);
  });
}

function renderComingSoon() {
  const grid = document.getElementById("comingSoonGrid");
  grid.innerHTML = "";
  comingSoonMovies.forEach(movie => {
    const isSet = state.reminders.has(movie.id);
    const card = document.createElement("div");
    card.className = "movie-card";
    card.innerHTML = `
      <div class="movie-poster"><img src="${movie.poster}" alt="${movie.title}"></div>
      <div class="movie-info">
        <h3>${movie.title}</h3>
        <div class="meta-row"><span>${movie.genre}</span></div>
        <p class="release-date">📅 Releasing ${movie.releaseDate}</p>
        <button class="remind-btn ${isSet ? 'active' : ''}" data-id="${movie.id}">
          ${isSet ? '🔔 Reminder Set' : '🔕 Remind Me'}
        </button>
      </div>
    `;
    card.querySelector(".remind-btn").addEventListener("click", (e) => {
      toggleReminder(movie.id, e.target);
    });
    grid.appendChild(card);
  });
}

function toggleReminder(id, btn) {
  if (state.reminders.has(id)) {
    state.reminders.delete(id);
    btn.classList.remove("active");
    btn.textContent = "🔕 Remind Me";
    showToast("Reminder removed.");
  } else {
    state.reminders.add(id);
    btn.classList.add("active");
    btn.textContent = "🔔 Reminder Set";
    showToast("We'll remind you before release!", "success");
  }
}

function renderOffers() {
  const grid = document.getElementById("offersGrid");
  grid.innerHTML = offersData.map(o => `
    <div class="offer-card"><h3>${o.title}</h3><p>${o.desc}</p></div>
  `).join("");
}

function renderReviews() {
  const grid = document.getElementById("reviewsGrid");
  grid.innerHTML = reviewsData.map(r => `
    <div class="review-card">
      <div class="review-stars">${"⭐".repeat(r.rating)}</div>
      <p class="review-text">"${r.text}"</p>
      <div class="review-user">
        <div class="review-avatar">${r.name.charAt(0)}</div>
        <span>${r.name}</span>
      </div>
    </div>
  `).join("");
}

/* ---------------------------------------------------------
   7. SEARCH SYSTEM — dynamic real-time filtering
   --------------------------------------------------------- */
function initSearch() {
  const input = document.getElementById("searchInput");
  const resultsBox = document.getElementById("searchResults");

  input.addEventListener("input", () => {
    const query = input.value.trim().toLowerCase();

    if (query === "") {
      resultsBox.classList.remove("active");
      renderNowShowing();
      return;
    }

    const filtered = nowShowingMovies.filter(m =>
      m.title.toLowerCase().includes(query) ||
      m.genre.toLowerCase().includes(query) ||
      m.language.toLowerCase().includes(query)
    );

    // Update main grid live
    renderNowShowing(filtered);

    // Update dropdown preview
    if (filtered.length > 0) {
      resultsBox.innerHTML = filtered.map(m => `
        <div class="search-result-item" data-id="${m.id}">
          <img src="${m.poster}" alt="${m.title}">
          <div class="sr-info"><strong>${m.title}</strong><p>${m.genre} • ${m.language}</p></div>
        </div>
      `).join("");
      resultsBox.classList.add("active");

      resultsBox.querySelectorAll(".search-result-item").forEach(item => {
        item.addEventListener("click", () => {
          openMovieDetails(Number(item.dataset.id));
          resultsBox.classList.remove("active");
          input.value = "";
          renderNowShowing();
        });
      });
    } else {
      resultsBox.innerHTML = `<div class="search-result-item">No movies found</div>`;
      resultsBox.classList.add("active");
    }
  });

  // Close dropdown when clicking outside
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-box") && !e.target.closest(".search-results")) {
      resultsBox.classList.remove("active");
    }
  });
}

/* ---------------------------------------------------------
   8. MOVIE DETAILS MODAL
   --------------------------------------------------------- */
function openMovieDetails(id) {
  const movie = nowShowingMovies.find(m => m.id === id);
  if (!movie) return;
  state.currentMovie = movie;

  document.getElementById("movieModalBody").innerHTML = `
    <img src="${movie.poster}" class="modal-poster" alt="${movie.title}">
    <h2>${movie.title}</h2>
    <div class="modal-meta">
      <span>⭐ ${movie.rating}</span><span>${movie.duration}</span>
      <span>${movie.genre}</span><span>${movie.language}</span>
    </div>
    <p class="overview">${movie.overview}</p>
    <div class="cast-row"><b>Cast:</b> ${movie.cast}</div>
    <div class="cast-row"><b>Director:</b> ${movie.director}</div>
    <div class="modal-movie-actions">
      <button class="btn btn-outline" id="trailerBtnModal">▶ Watch Trailer</button>
      <button class="btn btn-primary" id="bookBtnModal">🎬 Book Ticket</button>
    </div>
  `;

  document.getElementById("trailerBtnModal").addEventListener("click", () => {
    showToast("Trailer playback is a demo feature in this build.");
  });
  document.getElementById("bookBtnModal").addEventListener("click", () => {
    closeModal("movieModal");
    openSeatBooking(movie.id);
  });

  openModal("movieModal");
}

/* ---------------------------------------------------------
   9. SEAT BOOKING SYSTEM
   --------------------------------------------------------- */
function generateSeatMap() {
  // Rows A-B = VIP, C-E = Premium, F-H = Standard
  const rows = ["A", "B", "C", "D", "E", "F", "G", "H"];
  const seatsPerRow = 10;
  const map = [];

  rows.forEach(row => {
    let type = "standard";
    let price = 150;
    if (["A", "B"].includes(row)) { type = "vip"; price = 550; }
    else if (["C", "D", "E"].includes(row)) { type = "premium"; price = 350; }

    for (let i = 1; i <= seatsPerRow; i++) {
      const seatId = `${row}${i}`;
      map.push({ id: seatId, row, type, price });
      state.seatPrices[seatId] = price;
    }
  });
  return map;
}

function randomOccupiedSeats(allSeats) {
  const occupiedCount = Math.floor(allSeats.length * 0.25);
  const shuffled = [...allSeats].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, occupiedCount).map(s => s.id);
}

function openSeatBooking(movieId) {
  const movie = nowShowingMovies.find(m => m.id === movieId);
  if (!movie) return;
  state.currentMovie = movie;
  state.selectedSeats = [];
  state.seatPrices = {};

  document.getElementById("seatMovieTitle").textContent = `${movie.title} — Select Your Seats`;

  const seatMapData = generateSeatMap();
  state.occupiedSeats = randomOccupiedSeats(seatMapData);

  const seatMapEl = document.getElementById("seatMap");
  seatMapEl.innerHTML = "";

  const rows = [...new Set(seatMapData.map(s => s.row))];
  rows.forEach(row => {
    const rowDiv = document.createElement("div");
    rowDiv.className = "seat-row";
    rowDiv.innerHTML = `<span class="row-label">${row}</span>`;

    seatMapData.filter(s => s.row === row).forEach(seat => {
      const seatEl = document.createElement("div");
      const isOccupied = state.occupiedSeats.includes(seat.id);
      seatEl.className = `seat ${seat.type}${isOccupied ? " occupied" : ""}`;
      seatEl.textContent = seat.id;
      seatEl.dataset.id = seat.id;
      seatEl.dataset.price = seat.price;

      if (!isOccupied) {
        seatEl.addEventListener("click", () => toggleSeat(seatEl, seat.id, seat.price));
      }
      rowDiv.appendChild(seatEl);
    });
    seatMapEl.appendChild(rowDiv);
  });

  updateSeatSummary();
  openModal("seatModal");
}

function toggleSeat(seatEl, seatId, price) {
  const index = state.selectedSeats.indexOf(seatId);
  if (index > -1) {
    state.selectedSeats.splice(index, 1);
    seatEl.classList.remove("selected");
  } else {
    if (state.selectedSeats.length >= 10) {
      showToast("Maximum 10 seats per booking allowed.");
      return;
    }
    state.selectedSeats.push(seatId);
    seatEl.classList.add("selected");
  }
  updateSeatSummary();
}

function updateSeatSummary() {
  const total = state.selectedSeats.reduce((sum, id) => sum + (state.seatPrices[id] || 0), 0);
  document.getElementById("selectedSeatsText").textContent =
    state.selectedSeats.length ? state.selectedSeats.join(", ") : "None";
  document.getElementById("totalPriceText").textContent = formatCurrency(total);
}

/* ---------------------------------------------------------
   10. TICKET SUMMARY
   --------------------------------------------------------- */
function openTicketSummary() {
  if (state.selectedSeats.length === 0) {
    showToast("Please select at least one seat.");
    return;
  }

  const movie = state.currentMovie;
  const theatre = document.getElementById("theatreSelect").value;
  const date = document.getElementById("dateSelect").value;
  const time = document.getElementById("timeSelect").value;
  const total = state.selectedSeats.reduce((sum, id) => sum + (state.seatPrices[id] || 0), 0);
  const convenienceFee = Math.round(total * 0.05);
  const grandTotal = total + convenienceFee;

  document.getElementById("summaryCardBody").innerHTML = `
    <div class="summary-row"><span>Movie</span><span>${movie.title}</span></div>
    <div class="summary-row"><span>Theatre</span><span>${theatre}</span></div>
    <div class="summary-row"><span>Date</span><span>${date}</span></div>
    <div class="summary-row"><span>Time</span><span>${time}</span></div>
    <div class="summary-row"><span>Seats (${state.selectedSeats.length})</span><span>${state.selectedSeats.join(", ")}</span></div>
    <div class="summary-row"><span>Ticket Price</span><span>${formatCurrency(total)}</span></div>
    <div class="summary-row"><span>Convenience Fee</span><span>${formatCurrency(convenienceFee)}</span></div>
    <div class="summary-row"><span>Total Amount</span><span>${formatCurrency(grandTotal)}</span></div>
  `;

  state.grandTotal = grandTotal;
  closeModal("seatModal");
  openModal("summaryModal");
}

/* ---------------------------------------------------------
   11. PAYMENT SYSTEM
   --------------------------------------------------------- */
function renderPaymentForm(method) {
  const form = document.getElementById("paymentForm");
  if (method === "upi") {
    form.innerHTML = `<input type="text" placeholder="Enter UPI ID (e.g. name@upi)" id="payInput1">`;
  } else if (method === "credit" || method === "debit") {
    form.innerHTML = `
      <input type="text" placeholder="Card Number" maxlength="16" id="payInput1">
      <input type="text" placeholder="Name on Card" id="payInput2">
      <div style="display:flex; gap:10px;">
        <input type="text" placeholder="MM/YY" maxlength="5" style="flex:1">
        <input type="text" placeholder="CVV" maxlength="3" style="flex:1">
      </div>
    `;
  } else if (method === "netbanking") {
    form.innerHTML = `
      <select style="width:100%; background:var(--glass); border:1px solid var(--glass-border); color:#fff; padding:12px; border-radius:8px;">
        <option>State Bank of India</option><option>HDFC Bank</option>
        <option>ICICI Bank</option><option>Axis Bank</option>
      </select>`;
  } else if (method === "wallet") {
    form.innerHTML = `
      <select style="width:100%; background:var(--glass); border:1px solid var(--glass-border); color:#fff; padding:12px; border-radius:8px;">
        <option>Paytm</option><option>PhonePe</option><option>Amazon Pay</option>
      </select>`;
  }
}

function openPaymentModal() {
  closeModal("summaryModal");
  document.getElementById("paymentAmount").textContent = formatCurrency(state.grandTotal || 0);
  renderPaymentForm("upi");
  openModal("paymentModal");
}

function initPaymentMethodToggle() {
  document.querySelectorAll('input[name="pay"]').forEach(radio => {
    radio.addEventListener("change", (e) => renderPaymentForm(e.target.value));
  });
}

function processPayment() {
  // Simulated payment processing (no real backend)
  showToast("Processing payment...", "default");
  setTimeout(() => {
    closeModal("paymentModal");
    const bookingId = "QS" + Math.floor(100000 + Math.random() * 900000);
    document.getElementById("confirmBookingId").textContent = `Booking ID: ${bookingId}`;
    openModal("confirmModal");
    showToast("Payment successful!", "success");
  }, 1200);
}

/* ---------------------------------------------------------
   12. LOGIN SYSTEM (UI + validation only, no backend)
   --------------------------------------------------------- */
function initLogin() {
  document.getElementById("loginBtn").addEventListener("click", () => openModal("loginModal"));

  document.getElementById("loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const phone = document.getElementById("loginPhone").value.trim();
    const errorEl = document.getElementById("phoneError");

    if (!/^[6-9]\d{9}$/.test(phone)) {
      errorEl.textContent = "Enter a valid 10-digit Indian mobile number.";
      return;
    }
    errorEl.textContent = "";
    closeModal("loginModal");
    showToast("OTP sent to +91 " + phone, "success");
  });
}

/* ---------------------------------------------------------
   13. NAVBAR — hamburger + scroll behavior
   --------------------------------------------------------- */
function initNavbar() {
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");

  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  // Close mobile menu when a link is clicked
  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navLinks.querySelectorAll("a").forEach(l => l.classList.remove("active"));
      link.classList.add("active");
    });
  });
}

/* ---------------------------------------------------------
   14. MODAL CLOSE HANDLERS (shared across all modals)
   --------------------------------------------------------- */
function initModalClosers() {
  document.querySelectorAll(".modal-close").forEach(btn => {
    btn.addEventListener("click", () => closeModal(btn.dataset.close));
  });

  document.querySelectorAll(".modal-overlay").forEach(overlay => {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeModal(overlay.id);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-overlay.active").forEach(m => closeModal(m.id));
    }
  });
}

/* ---------------------------------------------------------
   15. EVENT BINDINGS — buttons that trigger flows
   --------------------------------------------------------- */
function initActionButtons() {
  document.getElementById("heroBookBtn").addEventListener("click", (e) => {
    const movieId = Number(e.target.dataset.movieId);
    openSeatBooking(movieId);
  });

  document.getElementById("heroTrailerBtn").addEventListener("click", () => {
    showToast("Trailer playback is a demo feature in this build.");
  });

  document.getElementById("proceedToSummaryBtn").addEventListener("click", openTicketSummary);
  document.getElementById("proceedToPaymentBtn").addEventListener("click", openPaymentModal);
  document.getElementById("payNowBtn").addEventListener("click", processPayment);
  document.getElementById("closeConfirmBtn").addEventListener("click", () => closeModal("confirmModal"));
}

/* ---------------------------------------------------------
   16. APP INITIALIZATION
   --------------------------------------------------------- */
function initApp() {
  initHero();
  renderNowShowing();
  renderComingSoon();
  renderOffers();
  renderReviews();
  initSearch();
  initNavbar();
  initLogin();
  initModalClosers();
  initActionButtons();
  initPaymentMethodToggle();
}

document.addEventListener("DOMContentLoaded", initApp);
