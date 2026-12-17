const fs = require("node:fs");


const employees = []

const thomas = {
  ID: 1,
  name: "thomas",
  workRecords: [
    {
      category: 'curry',
      hours: 20,
      minutes: 24,
      hourlyRate: 203,
      overtimehours: 2,
      overtimeMinutes:27
    },
    {
      category: 'front desk',
      hours: 20,
      minutes: 54,
      hourlyRate: 203,
      overtimehours: 0,
      overtimeMinutes : 40
    },
    {
      category: 'Fry table',
      hours: 40,
      minutes : 33,
      hourlyRate: 207,
      overtimehours: 4,
      overtimeMinutes: 57
    }
  ],
  bonuses: 400,
  deductions: 150
}
const david = {
  ID: 4,
  name: "David",
  workRecords: [
    {
      category: 'Fry table',
      hours:-5,
      minutes : 300,
      hourlyRate: 0,
      overtimehours: 3,
      overtimeMinutes : 27
    }
  ],
  bonuses: 300,
  deductions: 150
}
const alex = {
  ID: 2,
  name: "Alex",
  workRecords: [
    {
      category: 'curry',
      hours: 80,
      minutes :0 ,
      hourlyRate: 203,
      overtimehours: 4,
      overtimeMinutes : 15
    }
  ],
  bonuses: 500,
  deductions: 300
}

employees.push(thomas,david,alex);

function calculateBaseSalary (employee) {
  const BaseSalary = employee.workRecords.reduce((total, record) => {
    return total + (record.hours + record.minutes / 60) * record.hourlyRate
  }, 0)
  return BaseSalary
}

function calculateOvertimeSalary (employee) {
  const OvertimePay = employee.workRecords.reduce((totalOvertime, record) => {
    return totalOvertime + (record.overtimehours + record.overtimeMinutes /60 )* record.hourlyRate
  }, 0)
  return OvertimePay
}

function calculateGrossSalary (employee) {
  let basePay = calculateBaseSalary(employee)
  let overtimepay = calculateOvertimeSalary(employee)
  const grossPay = basePay + overtimepay + employee.bonuses
  return grossPay
}

function calculateNetSalary (employee) {
  let gross = calculateGrossSalary(employee)
  const NetPay = gross - employee.deductions
  return NetPay
}

function validateEmployee (employee) {
  const errors = [];

  if (!Number.isFinite(employee.bonuses) ||
    employee.bonuses < 0) {
    errors.push("Invalid bonus amount");
  }

  if (!Number.isFinite(employee.deductions) ||
    employee.deductions < 0) {
    errors.push("Invalid deduction amount");
  }
  
  if (employee.name.trim() === "") {
    errors.push( "employee name cannot be empty ");
  }
  
  const invalidRecord = employee.workRecords.forEach((record) => {

    if (!Number.isInteger(record.hours) ||
        record.hours < 0) {
        errors.push("Invalid working hours")
    }

    if (!Number.isInteger(record.minutes) ||
        record.minutes < 0 ||
        record.minutes >= 60) {
        errors.push("Invalid working minutes")
    }

    if(!Number.isInteger(record.overtimehours) ||
        record.overtimehours < 0 ){
        errors.push("Invalid working overtime hours")
    }

    if(!Number.isInteger(record.overtimeMinutes) ||
        record.overtimeMinutes < 0 ||
        record.overtimeMinutes >= 60 ){
        errors.push("Invalid working overtime minutes")
    }

    if(!Number.isFinite(record.hourlyRate) ||
        record.hourlyRate <= 0 ){
        errors.push("Invalid hourly Rate ")
    }

    
  });

  return {
        valid : errors.length === 0 ,
        errors : errors 
      };  

}


function generatePayroll (employees) {
  const validEmployee = employees.filter((employee)=> {
    return validateEmployee(employee).valid ;
  })

  const invalidEmployees = employees
  .filter(employee => { return !validateEmployee(employee).valid ; 
  })
  .map((employee)=>{
    const savedResult = validateEmployee(employee)

    return {
      name : employee.name,
      errors : savedResult.errors
    }
  })

  const payroll = validEmployee.map(employee => {
    let basePay = calculateBaseSalary(employee)
    let overtimepay = calculateOvertimeSalary(employee)
    let grosspay = calculateGrossSalary(employee)
    let netpay = calculateNetSalary(employee)

    const employeePayroll = {
      name: employee.name,
      base_pay: Math.round(basePay),
      Overtime_pay: Math.round(overtimepay),
      gross_pay: Math.round(grosspay),
      net_pay: Math.round(netpay)
    }
    return employeePayroll
  })
  return {
    payroll,
    invalidEmployees
  }
}


 function generateCSV(payroll){
  const rows = payroll.map((employee)=>{
    return `${employee.name},${employee.base_pay},${employee.Overtime_pay},${employee.gross_pay},${employee.net_pay}`
  })
  return rows.join("\n") ;
 }
const headers = "name,base_pay,overtime_pay,gross_pay,net_pay";
const result = generatePayroll(employees)
const csv =  generateCSV(result.payroll);
const finalResult = headers + "\n" + csv ;


function exportCSV(csvContent) {
  fs.writeFileSync("payroll.csv", csvContent);

}

exportCSV(finalResult);

//console.log("Valid Employees: ");
//console.table(result.payroll);

//console.log("Invalid Employees: ");
//console.table(result.invalidEmployees)

//console.table(alex.workRecords)

