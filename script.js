// Advanced Library Management System - JavaScript

// Data Storage
let currentUser = null;
let users = JSON.parse(localStorage.getItem('libraryUsers')) || [];
let books = JSON.parse(localStorage.getItem('libraryBooks')) || [
    {
        id: 1,
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        isbn: "978-0-06-112008-4",
        category: "Fiction",
        publisher: "J.B. Lippincott & Co.",
        year: 1960,
        quantity: 5,
        available: 3,
        issued: 2,
        cover: "📖"
    },
    {
        id: 2,
        title: "1984",
        author: "George Orwell",
        isbn: "978-0-452-28423-4",
        category: "Fiction",
        publisher: "Secker & Warburg",
        year: 1949,
        quantity: 4,
        available: 4,
        issued: 0,
        cover: "📚"
    },
    {
        id: 3,
        title: "Pride and Prejudice",
        author: "Jane Austen",
        isbn: "978-0-14-143951-8",
        category: "Fiction",
        publisher: "T. Egerton",
        year: 1813,
        quantity: 6,
        available: 4,
        issued: 2,
        cover: "📕"
    },
    {
        id: 4,
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        isbn: "978-0-7432-7356-5",
        category: "Fiction",
        publisher: "Charles Scribner's Sons",
        year: 1925,
        quantity: 5,
        available: 3,
        issued: 2,
        cover: "📗"
    },
    {
        id: 5,
        title: "The Catcher in the Rye",
        author: "J.D. Salinger",
        isbn: "978-0-316-76948-0",
        category: "Fiction",
        publisher: "Little, Brown and Company",
        year: 1951,
        quantity: 4,
        available: 2,
        issued: 2,
        cover: "📘"
    },
    {
        id: 6,
        title: "A Brief History of Time",
        author: "Stephen Hawking",
        isbn: "978-0-553-38016-3",
        category: "Science",
        publisher: "Bantam Books",
        year: 1988,
        quantity: 7,
        available: 5,
        issued: 2,
        cover: "🔬"
    },
    {
        id: 7,
        title: "Sapiens",
        author: "Yuval Noah Harari",
        isbn: "978-0-062-31609-7",
        category: "History",
        publisher: "Harper",
        year: 2011,
        quantity: 8,
        available: 6,
        issued: 2,
        cover: "🌍"
    },
    {
        id: 8,
        title: "The Pragmatic Programmer",
        author: "Andrew Hunt",
        isbn: "978-0-201-61622-4",
        category: "Technology",
        publisher: "Addison-Wesley",
        year: 1999,
        quantity: 6,
        available: 4,
        issued: 2,
        cover: "💻"
    },
    {
        id: 9,
        title: "Clean Code",
        author: "Robert C. Martin",
        isbn: "978-0-132-35088-4",
        category: "Technology",
        publisher: "Prentice Hall",
        year: 2008,
        quantity: 5,
        available: 3,
        issued: 2,
        cover: "⚙️"
    },
    {
        id: 10,
        title: "Steve Jobs",
        author: "Walter Isaacson",
        isbn: "978-1-451-64853-9",
        category: "Biography",
        publisher: "Simon & Schuster",
        year: 2011,
        quantity: 4,
        available: 2,
        issued: 2,
        cover: "🍎"
    }
];

let issuedBooks = JSON.parse(localStorage.getItem('issuedBooks')) || [];
let activities = JSON.parse(localStorage.getItem('activities')) || [];

// Top 10 Authors Data
const topAuthors = [
    { name: "William Shakespeare", books: ["Hamlet", "Romeo and Juliet", "Macbeth"], avatar: "🎭" },
    { name: "Jane Austen", books: ["Pride and Prejudice", "Sense and Sensibility", "Emma"], avatar: "✍️" },
    { name: "Charles Dickens", books: ["Great Expectations", "Oliver Twist", "A Tale of Two Cities"], avatar: "📜" },
    { name: "George Orwell", books: ["1984", "Animal Farm", "Homage to Catalonia"], avatar: "🦅" },
    { name: "J.K. Rowling", books: ["Harry Potter Series", "The Casual Vacancy"], avatar: "⚡" },
    { name: "Stephen King", books: ["The Shining", "It", "The Stand"], avatar: "👻" },
    { name: "Agatha Christie", books: ["Murder on the Orient Express", "And Then There Were None"], avatar: "🔍" },
    { name: "Ernest Hemingway", books: ["The Old Man and the Sea", "A Farewell to Arms"], avatar: "🎣" },
    { name: "Mark Twain", books: ["The Adventures of Tom Sawyer", "Huckleberry Finn"], avatar: "🚣" },
    { name: "Leo Tolstoy", books: ["War and Peace", "Anna Karenina"], avatar: "📖" }
];

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initSlideshow();
    setupAuthListeners();
    checkLoginStatus();
});

// Background Slideshow
function initSlideshow() {
    const slides = document.querySelectorAll('.slide');
    let currentSlide = 0;
    
    setInterval(() => {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }, 5000);
}

// Auth Listeners
function setupAuthListeners() {
    document.getElementById('showRegister').addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById('loginPage').style.display = 'none';
        document.getElementById('registerPage').style.display = 'flex';
    });

    document.getElementById('showLogin').addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById('registerPage').style.display = 'none';
        document.getElementById('loginPage').style.display = 'flex';
    });

    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('registerForm').addEventListener('submit', handleRegister);
}

// Check Login Status
function checkLoginStatus() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showDashboard();
    }
}

// Handle Registration
function handleRegister(e) {
    e.preventDefault();
    
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const phone = document.getElementById('regPhone').value;
    const address = document.getElementById('regAddress').value;
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('regConfirmPassword').value;

    if (password !== confirmPassword) {
        showNotification('Passwords do not match!', 'error');
        return;
    }

    if (users.find(u => u.email === email)) {
        showNotification('Email already registered!', 'error');
        return;
    }

    const newUser = {
        id: Date.now(),
        name,
        email,
        phone,
        address,
        password,
        joinDate: new Date().toLocaleDateString(),
        issuedBooks: []
    };

    users.push(newUser);
    localStorage.setItem('libraryUsers', JSON.stringify(users));
    
    showNotification('Registration successful! Please login.', 'success');
    document.getElementById('registerForm').reset();
    document.getElementById('registerPage').style.display = 'none';
    document.getElementById('loginPage').style.display = 'flex';
}

// Handle Login
function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        showDashboard();
        showNotification('Login successful!', 'success');
    } else {
        showNotification('Invalid credentials!', 'error');
    }
}

// Show Dashboard
function showDashboard() {
    document.getElementById('loginPage').style.display = 'none';
    document.getElementById('registerPage').style.display = 'none';
    document.getElementById('mainDashboard').style.display = 'block';
    
    document.getElementById('userName').textContent = currentUser.name;
    
    setupDashboardListeners();
    updateStats();
    displayBooks(books);
    displayMyBooks();
    displayTopAuthors();
    displayProfile();
    displayActivities();
}

// Setup Dashboard Listeners
function setupDashboardListeners() {
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = link.dataset.section;
            switchSection(section);
        });
    });

    // Logout
    document.getElementById('logoutBtn').addEventListener('click', handleLogout);

    // Add Book
    document.getElementById('addBookBtn').addEventListener('click', () => {
        document.getElementById('addBookModal').style.display = 'block';
    });

    document.getElementById('addBookForm').addEventListener('submit', addNewBook);

    // Search and Filter
    document.getElementById('searchBtn').addEventListener('click', searchBooks);
    document.getElementById('searchInput').addEventListener('keyup', (e) => {
        if (e.key === 'Enter') searchBooks();
    });
    document.getElementById('categoryFilter').addEventListener('change', filterByCategory);

    // Close Modals
    document.querySelectorAll('.close').forEach(btn => {
        btn.addEventListener('click', function() {
            this.parentElement.parentElement.style.display = 'none';
        });
    });

    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
        }
    });
}

// Switch Section
function switchSection(section) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    
    document.getElementById(section).classList.add('active');
    document.querySelector(`[data-section="${section}"]`).classList.add('active');
}

// Update Statistics
function updateStats() {
    const totalBooksCount = books.reduce((sum, book) => sum + book.quantity, 0);
    const availableCount = books.reduce((sum, book) => sum + book.available, 0);
    const myIssued = issuedBooks.filter(ib => ib.userId === currentUser.id).length;

    document.getElementById('totalBooks').textContent = totalBooksCount;
    document.getElementById('availableBooks').textContent = availableCount;
    document.getElementById('myIssuedBooks').textContent = myIssued;
    document.getElementById('totalMembers').textContent = users.length;
}

// Display Books
function displayBooks(booksToDisplay) {
    const grid = document.getElementById('booksGrid');
    grid.innerHTML = '';

    booksToDisplay.forEach(book => {
        const card = createBookCard(book);
        grid.appendChild(card);
    });
}

// Create Book Card
function createBookCard(book) {
    const card = document.createElement('div');
    card.className = 'book-card';
    
    const statusClass = book.available > 0 ? 'status-available' : 'status-issued';
    const statusText = book.available > 0 ? `${book.available} Available` : 'Not Available';
    
    card.innerHTML = `
        <div class="book-cover">${book.cover}</div>
        <h3>${book.title}</h3>
        <p><strong>Author:</strong> ${book.author}</p>
        <p><strong>Category:</strong> ${book.category}</p>
        <p><strong>Publisher:</strong> ${book.publisher}</p>
        <p><strong>Year:</strong> ${book.year}</p>
        <span class="book-status ${statusClass}">${statusText}</span>
        <div class="book-actions">
            <button class="btn btn-secondary" onclick="viewBookDetails(${book.id})">Details</button>
            ${book.available > 0 ? `<button class="btn btn-success" onclick="issueBook(${book.id})">Issue</button>` : ''}
        </div>
    `;
    
    return card;
}

// Add New Book
function addNewBook(e) {
    e.preventDefault();
    
    const newBook = {
        id: books.length > 0 ? Math.max(...books.map(b => b.id)) + 1 : 1,
        title: document.getElementById('bookTitle').value,
        author: document.getElementById('bookAuthor').value,
        isbn: document.getElementById('bookISBN').value,
        category: document.getElementById('bookCategory').value,
        publisher: document.getElementById('bookPublisher').value,
        year: parseInt(document.getElementById('bookYear').value),
        quantity: parseInt(document.getElementById('bookQuantity').value),
        available: parseInt(document.getElementById('bookQuantity').value),
        issued: 0,
        cover: "📚"
    };

    books.push(newBook);
    localStorage.setItem('libraryBooks', JSON.stringify(books));
    
    addActivity(`New book added: "${newBook.title}"`);
    displayBooks(books);
    updateStats();
    
    document.getElementById('addBookModal').style.display = 'none';
    document.getElementById('addBookForm').reset();
    showNotification('Book added successfully!', 'success');
}

// Issue Book
function issueBook(bookId) {
    const book = books.find(b => b.id === bookId);
    if (!book || book.available === 0) {
        showNotification('Book not available!', 'error');
        return;
    }

    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 14); // 14 days

    const issuedBook = {
        id: Date.now(),
        bookId: book.id,
        userId: currentUser.id,
        bookTitle: book.title,
        issueDate: new Date().toLocaleDateString(),
        dueDate: dueDate.toLocaleDateString(),
        returned: false
    };

    issuedBooks.push(issuedBook);
    book.available--;
    book.issued++;

    localStorage.setItem('libraryBooks', JSON.stringify(books));
    localStorage.setItem('issuedBooks', JSON.stringify(issuedBooks));
    
    addActivity(`"${book.title}" issued to ${currentUser.name}`);
    displayBooks(books);
    displayMyBooks();
    updateStats();
    
    showNotification(`"${book.title}" issued successfully!`, 'success');
}

// Return Book
function returnBook(issuedBookId) {
    const issuedBook = issuedBooks.find(ib => ib.id === issuedBookId);
    if (!issuedBook) return;

    const book = books.find(b => b.id === issuedBook.bookId);
    if (book) {
        book.available++;
        book.issued--;
    }

    issuedBook.returned = true;

    localStorage.setItem('libraryBooks', JSON.stringify(books));
    localStorage.setItem('issuedBooks', JSON.stringify(issuedBooks));
    
    addActivity(`"${issuedBook.bookTitle}" returned by ${currentUser.name}`);
    displayBooks(books);
    displayMyBooks();
    updateStats();
    
    showNotification('Book returned successfully!', 'success');
}

// Display My Books
function displayMyBooks() {
    const container = document.getElementById('myBooksList');
    const myBooks = issuedBooks.filter(ib => ib.userId === currentUser.id && !ib.returned);
    
    if (myBooks.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #666;">No books issued</p>';
        return;
    }

    container.innerHTML = myBooks.map(ib => `
        <div class="my-book-item">
            <div class="my-book-info">
                <h4>${ib.bookTitle}</h4>
                <p>Issue Date: ${ib.issueDate}</p>
                <p class="due-date">Due Date: ${ib.dueDate}</p>
            </div>
            <button class="btn btn-primary" onclick="returnBook(${ib.id})">Return</button>
        </div>
    `).join('');
}

// Display Top Authors
function displayTopAuthors() {
    const grid = document.getElementById('authorsGrid');
    
    grid.innerHTML = topAuthors.map(author => `
        <div class="author-card">
            <div class="author-header">
                <div class="author-avatar">${author.avatar}</div>
                <div class="author-info">
                    <h3>${author.name}</h3>
                    <p>${author.books.length} Books</p>
                </div>
            </div>
            <div class="author-books">
                ${author.books.map(book => `
                    <div class="author-book-item">
                        <span>📖 ${book}</span>
                    </div>
                `).join('')}
            </div>
        </div>
    `).join('');
}

// Display Profile
function displayProfile() {
    const container = document.getElementById('profileInfo');
    
    container.innerHTML = `
        <div class="profile-row">
            <span class="profile-label">Name:</span>
            <span>${currentUser.name}</span>
        </div>
        <div class="profile-row">
            <span class="profile-label">Email:</span>
            <span>${currentUser.email}</span>
        </div>
        <div class="profile-row">
            <span class="profile-label">Phone:</span>
            <span>${currentUser.phone}</span>
        </div>
        <div class="profile-row">
            <span class="profile-label">Address:</span>
            <span>${currentUser.address}</span>
        </div>
        <div class="profile-row">
            <span class="profile-label">Member Since:</span>
            <span>${currentUser.joinDate}</span>
        </div>
        <div class="profile-row">
            <span class="profile-label">Books Issued:</span>
            <span>${issuedBooks.filter(ib => ib.userId === currentUser.id && !ib.returned).length}</span>
        </div>
    `;
}

// Display Activities
function displayActivities() {
    const container = document.getElementById('activityList');
    const recentActivities = activities.slice(-5).reverse();
    
    if (recentActivities.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #666;">No recent activity</p>';
        return;
    }

    container.innerHTML = recentActivities.map(activity => `
        <div class="activity-item">
            <p>${activity.text}</p>
            <small>${activity.date}</small>
        </div>
    `).join('');
}

// Add Activity
function addActivity(text) {
    activities.push({
        text,
        date: new Date().toLocaleString()
    });
    localStorage.setItem('activities', JSON.stringify(activities));
    displayActivities();
}

// Search Books
function searchBooks() {
    const query = document.getElementById('searchInput').value.toLowerCase().trim();
    
    if (query === '') {
        displayBooks(books);
        return;
    }

    const filtered = books.filter(book => 
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query) ||
        book.isbn.includes(query)
    );

    displayBooks(filtered);
}

// Filter by Category
function filterByCategory() {
    const category = document.getElementById('categoryFilter').value;
    
    if (category === '') {
        displayBooks(books);
        return;
    }

    const filtered = books.filter(book => book.category === category);
    displayBooks(filtered);
}

// View Book Details
function viewBookDetails(bookId) {
    const book = books.find(b => b.id === bookId);
    if (!book) return;

    const modal = document.getElementById('bookDetailsModal');
    const content = document.getElementById('bookDetailsContent');
    
    content.innerHTML = `
        <div class="book-details">
            <div class="book-cover" style="margin: 0 auto 2rem;">${book.cover}</div>
            <h2>${book.title}</h2>
            <div class="detail-row">
                <span class="detail-label">Author:</span>
                <span class="detail-value">${book.author}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">ISBN:</span>
                <span class="detail-value">${book.isbn}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Category:</span>
                <span class="detail-value">${book.category}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Publisher:</span>
                <span class="detail-value">${book.publisher}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Year:</span>
                <span class="detail-value">${book.year}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Total Copies:</span>
                <span class="detail-value">${book.quantity}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Available:</span>
                <span class="detail-value">${book.available}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Issued:</span>
                <span class="detail-value">${book.issued}</span>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
}

// Handle Logout
function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('currentUser');
        currentUser = null;
        location.reload();
    }
}

// Show Notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: ${type === 'success' ? '#28a745' : '#dc3545'};
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.3);
        z-index: 3000;
        animation: slideIn 0.3s ease;
        font-weight: 600;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(400px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(400px); opacity: 0; }
    }
`;
document.head.appendChild(style);