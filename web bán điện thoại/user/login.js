 
const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");
const showRegisterLink = document.getElementById("show-register");
const showLoginLink = document.getElementById("show-login");
 const wrapper = document.querySelector(
  "#auth-modal-overlay .login-page-wrapper"
);
 
const loginError = document.getElementById("login-error");
const registerError = document.getElementById("register-error");
 
if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (loginError) loginError.textContent = "";

    const identifierInput = document.getElementById("login-identifier").value;
    const passwordInput = document.getElementById("login-password").value;
 
    let users = [];
    try {
      const usersFromStorage = localStorage.getItem("users");
      if (usersFromStorage) {
        const parsedUsers = JSON.parse(usersFromStorage);
        if (Array.isArray(parsedUsers)) {
          users = parsedUsers;
        }
      }
    } catch (e) {
      console.error("Lỗi đọc 'users' từ localStorage (khi đăng nhập):", e);
    } 

    const foundUser = users.find(
      (user) =>
        (user.phone === identifierInput || user.username === identifierInput) &&
        user.password === passwordInput
    );

    if (foundUser) {
      sessionStorage.setItem("loggedInUserName", foundUser.name);
      sessionStorage.setItem("loggedInUserPhone", foundUser.phone);
 
      window.location.reload(); 
    } else {
      if (loginError)
        loginError.textContent = "Sai thông tin đăng nhập hoặc mật khẩu.";
    }
  });
}
 
if (registerForm) {
  registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (registerError) {
      registerError.textContent = "";
      registerError.style.color = "";
    }

    const fullname = document.getElementById("register-name").value.trim();
    const username = document.getElementById("register-user").value.trim();
    const emailValue = document.getElementById("register-email").value.trim();
    const phoneValue = document.getElementById("register-phone").value.trim();
    const password = document.getElementById("register-password").value;
    const confirmPassword = document.getElementById(
      "register-confirm-password"
    ).value;
 
    if (fullname === "" || phoneValue === "" || username === "") {
      if (registerError)
        registerError.textContent =
          "Vui lòng nhập Họ và Tên, Tên đăng nhập và Số điện thoại.";
      return;
    }
    if (emailValue !== "" && !emailValue.endsWith("@gmail.com")) {
      if (registerError)
        registerError.textContent =
          "Email không hợp lệ. Vui lòng dùng địa chỉ '@gmail.com'.";
      return;
    }
    if (password !== confirmPassword) {
      if (registerError)
        registerError.textContent =
          "Mật khẩu xác nhận không khớp. Vui lòng thử lại!";
      return;
    } 
    let users = [];
    try {
      const usersFromStorage = localStorage.getItem("users");
      if (usersFromStorage) {
        const parsedUsers = JSON.parse(usersFromStorage);
        if (Array.isArray(parsedUsers)) {
          users = parsedUsers;
        }
      }
    } catch (e) {
      console.error("Lỗi đọc 'users' từ localStorage (khi đăng ký):", e);
    } 

    const existingUser = users.find(
      (user) => user.phone === phoneValue || user.username === username
    );

    if (existingUser) {
      if (existingUser.phone === phoneValue) {
        if (registerError)
          registerError.textContent =
            "Số điện thoại này đã được đăng ký. Vui lòng dùng số khác.";
      } else {
        if (registerError)
          registerError.textContent =
            "Tên đăng nhập này đã tồn tại. Vui lòng chọn tên khác.";
      }
      return;
    }

    const newUser = {
      phone: phoneValue,
      password: password,
      name: fullname,
      username: username,
      email: emailValue,
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    if (registerError) {
      registerError.textContent =
        "Đăng ký thành công! Đang chuyển về trang đăng nhập...";
      registerError.style.color = "#28a745";
    }

    setTimeout(function () {
      if (showLoginLink) {
        showLoginLink.click();  
      }
      if (registerError) {
        registerError.textContent = "";
        registerError.style.color = "";
      }
    }, 2000);
  });
}
 
if (showRegisterLink) {
  showRegisterLink.addEventListener("click", function (event) {
    event.preventDefault();
    if (loginForm) loginForm.classList.add("hidden");
    if (registerForm) registerForm.classList.remove("hidden");
    if (wrapper) wrapper.classList.add("register-active");
  });
}

if (showLoginLink) {
  showLoginLink.addEventListener("click", function (event) {
    event.preventDefault();
    if (loginForm) loginForm.classList.remove("hidden");
    if (registerForm) registerForm.classList.add("hidden");
    if (wrapper) wrapper.classList.remove("register-active");
  });
}
