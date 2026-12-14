
const customerAUserName = "ada.user";
const customerAPassword = "AdaSafe#21";
let customerAaccstat = "active";

const customerBUserName = "john.user";
const customerBPassword = "JohnSafe#34";
let customerBaccstat = "active";

const customerCUserName = "mary.user";
const customerCPassword = "MarySafe#56";
let customerCaccstat = "active";

const customerDUserName = "david.user";
const customerDPassword = "DavidSafe#78";
let customerDaccstat = "active";


// Individual customer security records
let customerAFailedAttempts = 0;
let customerASuccessfulLogins = 0;

let customerBFailedAttempts = 0;
let customerBSuccessfulLogins = 0;

let customerCFailedAttempts = 0;
let customerCSuccessfulLogins = 0;

let customerDFailedAttempts = 0;
let customerDSuccessfulLogins = 0;


// Company security policy and records
const maximumPasswordAttempts = 3;
const totalRegAccount = 4;

let totalSuccessfulAttempts = 0;
let totalFailedAttempts = 0;


let userName = prompt("ENTER YOUR USERNAME");
let userPassword = prompt("ENTER YOUR PASSWORD");


function customeridenfificationdetails(name, password) {

    let foundUser = null;
    let savedPassword = null;
    let accountStatus = null;

    let customerFailedAttempts = 0;
    let customerSuccessfulLogins = 0;


    function validation() {

        if (name === null || password === null) {
            alert("Please enter your details. Don't skip.");
            return false;

        } else if (name.trim() === "") {
            alert("Your username is missing.");
            return false;

        } else if (password.trim() === "") {
            alert("Your password is missing.");
            return false;

        } else {
            name = name.trim().toLowerCase();

            alert("Input accepted. Proceeding to identify your account.");
            return true;
        }
    }


    function checkuserNameandSavedPassword() {

        if (name === customerAUserName) {
            foundUser = name;
            savedPassword = customerAPassword;
            accountStatus = customerAaccstat;
            customerFailedAttempts = customerAFailedAttempts;
            customerSuccessfulLogins = customerASuccessfulLogins;

        } else if (name === customerBUserName) {
            foundUser = name;
            savedPassword = customerBPassword;
            accountStatus = customerBaccstat;
            customerFailedAttempts = customerBFailedAttempts;
            customerSuccessfulLogins = customerBSuccessfulLogins;

        } else if (name === customerCUserName) {
            foundUser = name;
            savedPassword = customerCPassword;
            accountStatus = customerCaccstat;
            customerFailedAttempts = customerCFailedAttempts;
            customerSuccessfulLogins = customerCSuccessfulLogins;

        } else if (name === customerDUserName) {
            foundUser = name;
            savedPassword = customerDPassword;
            accountStatus = customerDaccstat;
            customerFailedAttempts = customerDFailedAttempts;
            customerSuccessfulLogins = customerDSuccessfulLogins;

        } else {
            alert("User not found.");
            return false;
        }

        alert(`Welcome back ${name}. Proceeding to check account status.`);
        return true;
    }


    function checkAccountstatus() {

        switch (accountStatus) {

            case "active":
                alert("Your account is active. Proceed to verify your password.");
                return true;

            case "locked":
                alert("Access denied. Your account is locked.");
                return false;

            default:
                alert("Access denied. Invalid account status.");
                return false;
        }
    }


    function saveCustomerRecords() {

        if (foundUser === customerAUserName) {
            customerAFailedAttempts = customerFailedAttempts;
            customerASuccessfulLogins = customerSuccessfulLogins;

        } else if (foundUser === customerBUserName) {
            customerBFailedAttempts = customerFailedAttempts;
            customerBSuccessfulLogins = customerSuccessfulLogins;

        } else if (foundUser === customerCUserName) {
            customerCFailedAttempts = customerFailedAttempts;
            customerCSuccessfulLogins = customerSuccessfulLogins;

        } else if (foundUser === customerDUserName) {
            customerDFailedAttempts = customerFailedAttempts;
            customerDSuccessfulLogins = customerSuccessfulLogins;
        }
    }


    function lockCustomerAccount() {

        accountStatus = "locked";

        if (foundUser === customerAUserName) {
            customerAaccstat = "locked";

        } else if (foundUser === customerBUserName) {
            customerBaccstat = "locked";

        } else if (foundUser === customerCUserName) {
            customerCaccstat = "locked";

        } else if (foundUser === customerDUserName) {
            customerDaccstat = "locked";
        }
    }


    function verifyingpasswordandlogin(currentpassword) {

        if (currentpassword === savedPassword) {

            customerSuccessfulLogins++;
            totalSuccessfulAttempts++;

            // Successful login resets consecutive failures.
            customerFailedAttempts = 0;

            saveCustomerRecords();

            alert(`Login successful. Hello ${name}!`);
            return true;
        }


        customerFailedAttempts++;
        totalFailedAttempts++;

        let remainingAttempts =
            maximumPasswordAttempts - customerFailedAttempts;

        saveCustomerRecords();

        if (customerFailedAttempts >= maximumPasswordAttempts) {

            lockCustomerAccount();

            saveCustomerRecords();

            alert("Your account has been locked after three failed attempts.");
            return false;
        }

        alert(`Wrong password. You have ${remainingAttempts} attempts left.`);

        let newpassword = prompt("ENTER ANOTHER PASSWORD AND TRY AGAIN");

        if (newpassword === null || newpassword.trim() === "") {
            alert("Login cancelled. Your failed attempt has been recorded.");
            return false;
        }

        return verifyingpasswordandlogin(newpassword);
    }


    function userandcompanydetails() {

        let noOfActiveAcc = 0;
        let noOfLockedAcc = 0;

        if (customerAaccstat === "active") noOfActiveAcc++;
        if (customerBaccstat === "active") noOfActiveAcc++;
        if (customerCaccstat === "active") noOfActiveAcc++;
        if (customerDaccstat === "active") noOfActiveAcc++;

        if (customerAaccstat === "locked") noOfLockedAcc++;
        if (customerBaccstat === "locked") noOfLockedAcc++;
        if (customerCaccstat === "locked") noOfLockedAcc++;
        if (customerDaccstat === "locked") noOfLockedAcc++;

        return {
            totalRegisteredAccounts: totalRegAccount,
            activeAccounts: noOfActiveAcc,
            lockedAccounts: noOfLockedAcc,
            totalSuccessfulLogins: totalSuccessfulAttempts,
            totalFailedAttempts: totalFailedAttempts,

            customerRecords: {
                ada: {
                    failedAttempts: customerAFailedAttempts,
                    successfulLogins: customerASuccessfulLogins,
                    status: customerAaccstat
                },

                john: {
                    failedAttempts: customerBFailedAttempts,
                    successfulLogins: customerBSuccessfulLogins,
                    status: customerBaccstat
                },

                mary: {
                    failedAttempts: customerCFailedAttempts,
                    successfulLogins: customerCSuccessfulLogins,
                    status: customerCaccstat
                },

                david: {
                    failedAttempts: customerDFailedAttempts,
                    successfulLogins: customerDSuccessfulLogins,
                    status: customerDaccstat
                }
            }
        };
    }


    return {
        validation: validation,
        checkuserNameandSavedPassword: checkuserNameandSavedPassword,
        checkAccountstatus: checkAccountstatus,
        verifyingpasswordandlogin: verifyingpasswordandlogin,
        userandcompanydetails: userandcompanydetails
    };
}


// Main execution

const customerLoginDetails =
    customeridenfificationdetails(userName, userPassword);

const validationside = customerLoginDetails.validation();

if (validationside === false) {

    console.log("Access denied.");

} else {

    const checkuserNameandSavedPasswordside =
        customerLoginDetails.checkuserNameandSavedPassword();

    if (checkuserNameandSavedPasswordside === false) {

        console.log("Customer not found.");

    } else {

        const checkAccountstatusside =
            customerLoginDetails.checkAccountstatus();

        if (checkAccountstatusside === false) {

            console.log("Access denied. Account locked.");

        } else {

            const verifyingpasswordandloginside =
                customerLoginDetails.verifyingpasswordandlogin(userPassword);

            if (verifyingpasswordandloginside === false) {

                console.log("Login unsuccessful.");

            } else {

                console.log("Login successful.");
            }

            console.log(customerLoginDetails.userandcompanydetails());
        }
    }
}

