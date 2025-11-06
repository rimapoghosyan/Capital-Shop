var signupbtn = document.getElementById('signupbtn');
var loginbtn = document.getElementById('loginbtn');
var loginform = document.getElementById('loginform');
var registerform = document.getElementById('registerform');

var users = JSON.parse(localStorage.getItem('users')) || []
signupbtn.onclick = function () {
    registerform.style.display = 'flex';
    loginform.style.display = 'none';

}

loginbtn.onclick = function () {
    loginform.style.display = 'flex';
    registerform.style.display = 'none';
}


class User {
    constructor(name, email, password, confirmpassword) {
        this.name = name;
        this.email = email;
        this.password = password;
        this.confirmPassword = confirmpassword
    }
}

var name = email = password = confirmPassword = '';

function registration() {
    function Name() {
        var nameval = document.getElementById('name').value
        if (nameval == '') {
            alert('datark chi kara lini dasht@');
        } else if (nameval == null) {
            alert('partadir lracreq dasht@');
        } else if (!isNaN(+nameval)) {
            alert('asumem greq anun!!!');
        }
        else {
            name = nameval
        }
    }
    Name()

    function Email() {
        var emailval = document.getElementById('email').value
        if (emailval == '') {
            alert('datark chi kara lini dasht@');
        } else if (emailval == null) {
            alert('partadir lracreq dasht@');
        } else if (!isNaN(+emailval)) {
            alert('asumem greq email!!!');
        } else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(emailval)) {
            alert("sxal validacia");
        }
        else {
            email = emailval
        }

    }
    Email()

    function Password() {
        var passWordval = document.getElementById('password').value
        if (passWordval == '') {
            alert('datark chi kara lini dasht@');
        } else if (passWordval == null) {
            alert('partadir lracreq dasht@');
        } else if (passWordval.length < 4) {
            alert('apahov chi')
        }
        else {
            password = passWordval
        }

    }
    Password()

    function confirmPassword() {
        var confirmpassWordval = document.getElementById('confirmpassword').value
        if (confirmpassWordval == '') {
            alert('datark chi kara lini dasht@');
        } else if (confirmpassWordval == null) {
            alert('partadir lracreq dasht@');
        } else if (confirmpassWordval.length < 4) {
            alert('apahov chi')
        }
        else if (confirmpassWordval !== password) {
            alert('parolnery che hamnknum!!')
        }
        else {
            confirmpassWord = confirmpassWordval

        }
    }
    confirmPassword()
    var user = new User(name, email, password, confirmpassWord);
    console.log(user);
    users.push(user)
    localStorage.setItem('users', JSON.stringify(users));
    alert("duq grancveciq!!")
    loginform.style.display = 'flex';
    registerform.style.display = 'none';
}

function login() {
        var loginemailval = document.getElementById('loginemail').value;
        var confirmpasswordval = document.getElementById('loginpassword').value;

        var registereduser = users.find(user => user.email === loginemailval);

        if (!registereduser) {
            alert('tenc mard chka!');
        } else if (registereduser.password !== confirmpasswordval) {
            alert('sxal password');
        } else if (registereduser.email !== loginemailval) {
            alert("sxal email!!1")
        } else {
            location.href = '../../index.html'
        }
    }



