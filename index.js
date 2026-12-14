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
      hours: 60,
      minutes : 5,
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
    return totalOvertime + (record.overtimehours + record.overtimeMinutes /60 )* record.hourlyRate * 1.5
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
  if (employee.name.trim() === "") {
    return false
  }
  const invalidRecord = employee.workRecords.some((record) => {
    return !Number.isInteger(record.hours) ||
           record.hours < 0 ||

           !Number.isInteger(record.minutes) ||
           record.minutes < 0 ||
           record.minutes >= 60 ||

           !Number.isInteger(record.overtimehours) ||
           record.overtimehours < 0 ||

           !Number.isInteger(record.overtimeMinutes) ||
           record.overtimeMinutes < 0 ||
           record.overtimeMinutes >= 60 ||

           !Number.isFinite(record.hourlyRate) ||
           record.hourlyRate <= 0;
});

  if (invalidRecord) {
    return false
  } else {
    return true
  }
}

function generatePayroll (employees) {
  const validEmployee = employees.filter(employee => {
    return validateEmployee(employee)
  })

  const invalidEmployees = employees.filter(employee => {
    return !validateEmployee(employee)
  })

  const payroll = validEmployee.map(employee => {
    let basePay = calculateBaseSalary(employee)
    let overtimepay = calculateOvertimeSalary(employee)
    let grosspay = calculateGrossSalary(employee)
    let netpay = calculateNetSalary(employee)

    const employeePayroll = {
      name: employee.name,
      base_pay: basePay,
      Overtime_pay: overtimepay,
      gross_pay: grosspay,
      net_pay: netpay
    }
    return employeePayroll
  })
  return {
    payroll,
    invalidEmployees
  }
}

const result = generatePayroll(employees)

console.log("Valid Employees: ");
console.table(result.payroll);

console.log("Invalid Employees: ");
console.table(result.invalidEmployees)

//console.table(alex.workRecords)