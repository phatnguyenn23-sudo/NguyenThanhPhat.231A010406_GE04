const movies = [
    {
        id: 1,
        title: "Còn Ra Thể Thống Gì Nữa",
        year: 2026,
        genres: ["Cổ trang", "Hài hước", "Tình cảm", "Chuyển thể"],
        director: "Chưa công bố",
        actors: "Vương Sở Nhiên, Thừa Lỗi",
        description:
            "Còn Ra Thể Thống Gì Nữa kể về Vương Thúy Hoa – một nhân viên công sở bất ngờ xuyên vào tiểu thuyết và gặp Trương Tam, một bạo chúa ẩn mình nhiều năm. Cả hai cùng nắm trong tay kịch bản, hợp tác để thay đổi vận mệnh.",
        poster: "images/id1.jpg"
    },
    {
        id: 2,
        title: "Đường Cung Kỳ Án: Thanh Vụ Phong Minh",
        year: 2026,
        genres: ["Cổ trang", "Chuyển thể", "Chính kịch"],
        director: "Chưa công bố",
        actors: "Bạch Lộc, Vương Tinh Việt",
        description:
            "Đường Cung Kỳ Án lấy bối cảnh triều Đường, xoay quanh vụ án bí ẩn trong đêm Nguyên Tiêu. Hai nhân vật chính phối hợp điều tra, từng bước bóc trần âm mưu phía sau quyền lực cung đình.",
        poster: "images/id2.jpg"
    },
    {
        id: 3,
        title: "Vi Hữu Ám Hương Lai",
        year: 2023,
        genres: ["Cổ trang", "Tình cảm"],
        director: "Triệu Nhất Long",
        actors: "Châu Dã, Vương Tinh Việt",
        description:
            "Vi Hữu Ám Hương Lai kể về Hoa Thiển – cô gái tài hoa trong việc trồng mẫu đơn, bị cuốn vào cuộc hôn nhân sắp đặt với Trọng Dạ Lan, từ đó mở ra câu chuyện tình yêu đầy bi thương.",
        poster: "images/vi-huu-am-huong-lai.jpg"
    }
];

const movieList = document.getElementById("movieList");
const genreFilters = document.getElementById("genreFilters");
const searchInput = document.getElementById("searchInput");

let selectedGenres = [];
let searchKeyword = "";

/* Render movies */
function renderMovies(list) {
    movieList.innerHTML = "";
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

/* Render genres */
function renderGenres() {
    const genres = [...new Set(movies.flatMap(movie => movie.genres))];
    genreFilters.innerHTML = "";

    genres.forEach(genre => {
        const label = document.createElement("label");
        label.innerHTML = `
            <input type="checkbox" value="${genre}"> ${genre}
        `;

        label.querySelector("input").addEventListener("change", (e) => {
            if (e.target.checked) {
                selectedGenres.push(genre);
            } else {
                selectedGenres = selectedGenres.filter(g => g !== genre);
            }
            applyFilters();
        });

        genreFilters.appendChild(label);
        genreFilters.appendChild(document.createElement("br"));
    });
}

/* Apply filters */
function applyFilters() {
    const filteredMovies = movies.filter(movie => {
        const matchGenre =
            selectedGenres.length === 0 ||
            selectedGenres.some(g => movie.genres.includes(g));

        const matchSearch =
            movie.title.toLowerCase().includes(searchKeyword.toLowerCase());

        return matchGenre && matchSearch;
    });

    renderMovies(filteredMovies);
}

/* Debounce */
function debounce(fn, delay) {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args), delay);
    };
}

searchInput.addEventListener(
    "input",
    debounce((e) => {
        searchKeyword = e.target.value.trim();
        applyFilters();
    }, 400)
);

/* Modal */
const modal = document.getElementById("movieModal");
const modalBody = document.getElementById("modalBody");
const closeModal = document.getElementById("closeModal");

closeModal.addEventListener("click", () => {
    modal.style.display = "none";
});

function openModal(movie) {
    modalBody.innerHTML = `
        <img src="${movie.poster}" style="width:100%; margin-bottom:10px">
        <h2>${movie.title}</h2>
        <p><strong>Năm phát hành:</strong> ${movie.year}</p>
         <p><strong>Diễn viên:</strong> ${movie.actors}</p>
        <p><strong>Thể loại:</strong> ${movie.genres.join(", ")}</p>
        <p>${movie.description}</p>
    `;
    modal.style.display = "block";
}

/* Dark mode */
const toggle = document.getElementById("themeToggle");

toggle.addEventListener("change", () => {
    document.body.classList.toggle("dark-mode");
    localStorage.setItem(
        "theme",
        document.body.classList.contains("dark-mode")
    );
});

if (localStorage.getItem("theme") === "true") {
    document.body.classList.add("dark-mode");
    toggle.checked = true;
}

/* Init */
renderGenres();
renderMovies(movies);
