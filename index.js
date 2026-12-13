const employees = []

const thomas = {
  ID: 1,
  name: "thomas",
  workRecords: [
    {
      category: 'curry',
      hours: 20,
      hourlyRate: 203,
      overtime: 2
    },
    {
      category: 'front desk',
      hours: 20,
      hourlyRate: 203,
      overtime: 0
    },
    {
      category: 'Fry table',
      hours: 40,
      hourlyRate: 207,
      overtime: 4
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
      hourlyRate: 0,
      overtime: 3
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
      hourlyRate: 203,
      overtime: 4
    }
  ],
  bonuses: 500,
  deductions: 300
}

employees.push(thomas,david,alex);

function calculateBaseSalary (employee) {
  const BaseSalary = employee.workRecords.reduce((total, record) => {
    return total + record.hours * record.hourlyRate
  }, 0)
  return BaseSalary
}

function calculateOvertimeSalary (employee) {
  const OvertimePay = employee.workRecords.reduce((totalOvertime, record) => {
    return totalOvertime + record.overtime * record.hourlyRate * 1.5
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
    return record.hours < 0 || record.overtime < 0 || record.hourlyRate <= 0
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
console.table(result.invalidEmployees);
