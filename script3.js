var bankName = "Secure Bank";
let customerEligible = false;
const minimumSalary = 25000;
 
function calculateLoan(){
    let principal = Number(document.getElementById("loan").value);
    let annualRate = Number(document.getElementById("rate").value);
    let years = Number(document.getElementById("years").value);
 
    let monthlyRate = annualRate/12/100;
    let months = years*12;
 
    let emi = (principal*monthlyRate*Math.pow(1+monthlyRate,months))/
    (Math.pow(1+monthlyRate,months)-1);
 
    if(principal<= 1000000)
        customerEligible = true;
    else
        customerEligible = false;
 
    let totalInterest = 0;
    for(let i=1; i<=years; i++){
        totalInterest += principal*annualRate/100;
    }
 
    let status;
    switch(customerEligible){
        case true:
            status = "Eligible";
            break;
        default:
            status = "Not Eligible";
    }
 
    document.getElementById("result").innerHTML =
    "<b>Bank :</b> " + bankName +
    "<br><b>Loan Status :</b>" + status +
    "<br><b>Monthly EMI :</b> " + emi.toFixed(2) +
    "<br><b>Total Estimated Interest :</b> ₹ " + totalInterest.toFixed(2);
}
