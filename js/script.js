const movies = [
    {
        id: 1,
        title: "Còn Ra Thể Thống Gì Nữa",
        year: 2026,
        genres: ["Cổ trang", "Hài hước", "Tình cảm", "Chuyển thể"],
        director: "Chưa công bố",
        actors: "Vương Sở Nhiên, Thừa Lỗi",
        description:
            "Bộ phim kể về Vương Thúy Hoa – một nhân viên công sở xuyên vào tiểu thuyết và tìm cách thay đổi số phận.",
        poster: "images/id1.jpg"
    },
    {
        id: 2,
        title: "Đường Cung Kỳ Án: Thanh Vụ Phong Minh",
        year: 2026,
        genres: ["Cổ trang", "Chính kịch", "Chuyển thể"],
        director: "Chưa công bố",
        actors: "Bạch Lộc, Vương Tinh Việt",
        description:
            "Đường Cung Kỳ Án: Thanh Vụ Phong Minh kể về những vụ án trong quá trình làm nội vệ thuộc Nội Gián Cục và liên tiếp phá giải các kỳ án, cô tình cờ gặp lại ân nhân cứu mạng thuở nhỏ.",
        poster: "images/id2.jpg"
    },
    {
        id: 3,
        title: "Vi Hữu Ám Hương Lai",
        year: 2023,
        genres: ["Cổ trang", "Tình cảm"],
        director: "Bạch Vân Mặc, Quốc Hạo",
        actors: "Châu Dã, Vương Tinh Việt",
        description:
            "Câu chuyện tình yêu bi thương trong bối cảnh hôn nhân sắp đặt.",
        poster: "images/id3.jpg"
    },
    {
        id: 4,
        title: "Khánh Dư Niên",
        year: 2019,
        genres: ["Cổ trang", "Tình cảm", "Chuyển thể"],
        director: "Tôn Hạo",
        actors: "Trương Nhược Quân, Lý Thấm",
        description:
            "Câu chuyện về Phạm Nhàn và những âm mưu triều đình.",
        poster: "images/id4.jpg"
    },
    {
        id: 5,
        title: "Diên Hy Công Lược",
        year: 2018,
        genres: ["Cổ trang", "Tình cảm"],
        director: "Vu Chính",
        actors: "Ngô Cẩn Ngôn, Nhiếp Viễn",
        description:
            "Cuộc đấu trí khốc liệt nơi hậu cung nhà Thanh.",
        poster: "images/id5.jpg"
    }
];

const movieList = document.getElementById("movieList");
const genreFilters = document.getElementById("genreFilters");
const searchInput = document.getElementById("searchInput");
const modal = document.getElementById("movieModal");
const modalBody = document.getElementById("modalBody");
const closeModal = document.getElementById("closeModal");
const toggle = document.getElementById("themeToggle");

let selectedGenres = [];
let searchKeyword = "";

function renderMovies(list) {
    movieList.innerHTML = "";

    if (list.length === 0) {
        movieList.innerHTML = "<p>Không tìm thấy phim phù hợp</p>";
        return;
    }

    list.forEach(movie => {
        const card = document.createElement("div");
        card.className = "movie-card";
        card.innerHTML = `
            <img src="${movie.poster}" alt="${movie.title}">
            <h4>${movie.title} (${movie.year})</h4>
        `;
        card.addEventListener("click", () => openModal(movie));
        movieList.appendChild(card);
    });
}

function renderGenres() {
    const genres = [...new Set(movies.flatMap(m => m.genres))];
    genreFilters.innerHTML = "";

    genres.forEach(genre => {
        const label = document.createElement("label");
        label.innerHTML = `
            <input type="checkbox" value="${genre}">
            <span>${genre}</span>
        `;

        const checkbox = label.querySelector("input");
        checkbox.addEventListener("change", () => {
            if (checkbox.checked) {
                selectedGenres.push(genre);
            } else {
                selectedGenres = selectedGenres.filter(g => g !== genre);
            }
            applyFilters();
        });

        genreFilters.appendChild(label);
    });
}

function applyFilters() {
    const filtered = movies.filter(movie => {
        const matchGenre =
            selectedGenres.length === 0 ||
            selectedGenres.some(g => movie.genres.includes(g));

        const matchSearch =
            movie.title.toLowerCase().includes(searchKeyword.toLowerCase());

        return matchGenre && matchSearch;
    });

    renderMovies(filtered);
}

function debounce(fn, delay) {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args), delay);
    };
}

searchInput.addEventListener(
    "input",
    debounce(e => {
        searchKeyword = e.target.value.trim();
        applyFilters();
    }, 300)
);

function openModal(movie) {
    modalBody.innerHTML = `
        <img src="${movie.poster}" alt="${movie.title}">
        <h2>${movie.title}</h2>
        <p><strong>Năm:</strong> ${movie.year}</p>
        <p><strong>Đạo diễn:</strong> ${movie.director}</p>
        <p><strong>Diễn viên:</strong> ${movie.actors}</p>
        <p><strong>Thể loại:</strong> ${movie.genres.join(", ")}</p>
        <p>${movie.description}</p>
    `;
    modal.style.display = "block";
    document.body.classList.add("modal-open"); 
}


closeModal.addEventListener("click", () => {
    modal.style.display = "none";
    document.body.classList.remove("modal-open"); 
});

modal.addEventListener("click", e => {
    if (e.target === modal) {
        modal.style.display = "none";
        document.body.classList.remove("modal-open"); 
    }
});


toggle.addEventListener("change", () => {
    document.body.classList.toggle("dark-mode");
    localStorage.setItem("theme", document.body.classList.contains("dark-mode"));
});

if (localStorage.getItem("theme") === "true") {
    document.body.classList.add("dark-mode");
    toggle.checked = true;
}

renderGenres();
renderMovies(movies);
