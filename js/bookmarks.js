// ==========================================
// BOOKMARK STORAGE
// ==========================================

function getBookmarks() {
  return JSON.parse(localStorage.getItem("bookmarks")) || [];
}

function saveBookmarks(bookmarks) {
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
}

function isBookmarked(cve) {
  return getBookmarks().includes(cve);
}

function toggleBookmark(cve) {
  let bookmarks = getBookmarks();

  if (bookmarks.includes(cve)) {
    bookmarks = bookmarks.filter((item) => item !== cve);
  } else {
    bookmarks.push(cve);
  }

  saveBookmarks(bookmarks);

  applyFilters();
}
