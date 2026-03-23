// import { PrismaClient, LogType, SalaryType, Employee } from '@prisma/client';

// const prisma = new PrismaClient();

// async function main() {
//   console.log('🌱 Seeding database...');

//   // Crear empleados de prueba
//   const employees = [
//     {
//       name: 'Juan Pérez',
//       email: 'juan.perez@empresa.com',
//       phone: '+1234567890',
//       payrate: 25.0,
//       accountNumber: 'ACC001',
//       salary_type: SalaryType.HOURLY,
//       baseSalary: 4000.0,
//       department: 'Recursos Humanos',
//       position: 'Gerente de RRHH',
//       address: 'Calle 123, Ciudad',
//       hasVisitors: false,
//     },
//     {
//       name: 'María González',
//       email: 'maria.gonzalez@empresa.com',
//       phone: '+1234567891',
//       payrate: 30.0,
//       accountNumber: 'ACC002',
//       salary_type: SalaryType.BIWEEKLY,
//       baseSalary: 5000.0,
//       department: 'Tecnología',
//       position: 'Desarrolladora Senior',
//       address: 'Avenida 456, Ciudad',
//       hasVisitors: false,
//     },
//     {
//       name: 'Carlos López',
//       email: 'carlos.lopez@empresa.com',
//       phone: '+1234567892',
//       payrate: 20.0,
//       accountNumber: 'ACC003',
//       salary_type: SalaryType.HOURLY,
//       baseSalary: 3200.0,
//       department: 'Ventas',
//       position: 'Ejecutivo de Ventas',
//       address: 'Plaza 789, Ciudad',
//       hasVisitors: true,
//     },
//     {
//       name: 'Ana Martínez',
//       email: 'ana.martinez@empresa.com',
//       phone: '+1234567893',
//       payrate: 18.0,
//       accountNumber: 'ACC004',
//       salary_type: SalaryType.HOURLY,
//       baseSalary: 2900.0,
//       department: 'Administración',
//       position: 'Asistente Administrativa',
//       address: 'Boulevard 101, Ciudad',
//       hasVisitors: false,
//     },
//     {
//       name: 'Roberto Silva',
//       email: 'roberto.silva@empresa.com',
//       phone: '+1234567894',
//       payrate: 28.0,
//       accountNumber: 'ACC005',
//       salary_type: SalaryType.BIWEEKLY,
//       baseSalary: 4500.0,
//       department: 'Operaciones',
//       position: 'Supervisor de Operaciones',
//       address: 'Paseo 202, Ciudad',
//       hasVisitors: false,
//     },
//   ];

//   console.log('👥 Creating employees...');
//   const createdEmployees: Employee[] = [];
//   for (const employee of employees) {
//     const created = await prisma.employee.create({
//       data: employee,
//     });
//     createdEmployees.push(created);
//     console.log(`✅ Created employee: ${created.name}`);
//   }

//   // Crear logs de prueba para diferentes fechas
//   console.log('📝 Creating logs...');
//   const today = new Date();
//   const yesterday = new Date(today);
//   yesterday.setDate(yesterday.getDate() - 1);
//   const dayBeforeYesterday = new Date(today);
//   dayBeforeYesterday.setDate(dayBeforeYesterday.getDate() - 2);

//   const logData = [
//     // Logs de hoy
//     {
//       employeeId: createdEmployees[0].id,
//       LogType: LogType.IN,
//       createdAt: new Date(today.setHours(8, 0, 0, 0)),
//       details: 'Entrada puntual',
//     },
//     {
//       employeeId: createdEmployees[1].id,
//       LogType: LogType.IN,
//       createdAt: new Date(today.setHours(8, 15, 0, 0)),
//       details: 'Entrada normal',
//     },
//     {
//       employeeId: createdEmployees[2].id,
//       LogType: LogType.IN,
//       createdAt: new Date(today.setHours(8, 30, 0, 0)),
//       details: 'Entrada con retraso',
//     },

//     // Logs de ayer
//     {
//       employeeId: createdEmployees[0].id,
//       LogType: LogType.IN,
//       createdAt: new Date(yesterday.setHours(8, 0, 0, 0)),
//       details: 'Entrada ayer',
//     },
//     {
//       employeeId: createdEmployees[0].id,
//       LogType: LogType.OUT,
//       createdAt: new Date(yesterday.setHours(17, 0, 0, 0)),
//       details: 'Salida ayer',
//     },
//     {
//       employeeId: createdEmployees[1].id,
//       LogType: LogType.IN,
//       createdAt: new Date(yesterday.setHours(8, 10, 0, 0)),
//       details: 'Entrada ayer',
//     },
//     {
//       employeeId: createdEmployees[1].id,
//       LogType: LogType.OUT,
//       createdAt: new Date(yesterday.setHours(17, 30, 0, 0)),
//       details: 'Salida ayer',
//     },

//     // Logs de anteayer
//     {
//       employeeId: createdEmployees[3].id,
//       LogType: LogType.IN,
//       createdAt: new Date(dayBeforeYesterday.setHours(8, 5, 0, 0)),
//       details: 'Entrada anteayer',
//     },
//     {
//       employeeId: createdEmployees[3].id,
//       LogType: LogType.OUT,
//       createdAt: new Date(dayBeforeYesterday.setHours(16, 45, 0, 0)),
//       details: 'Salida anteayer',
//     },
//   ];

//   for (const log of logData) {
//     const created = await prisma.employeeLogs.create({
//       data: log,
//     });
//     console.log(`✅ Created log: ${log.LogType} for employee ${log.employeeId}`);
//   }

//   // Crear breaks de prueba
//   console.log('☕ Creating breaks...');
//   const breakData = [
//     {
//       employeeId: createdEmployees[0].id,
//       startTime: new Date(yesterday.setHours(12, 0, 0, 0)),
//       endTime: new Date(yesterday.setHours(13, 0, 0, 0)),
//       details: 'Almuerzo ayer',
//     },
//     {
//       employeeId: createdEmployees[1].id,
//       startTime: new Date(yesterday.setHours(12, 30, 0, 0)),
//       endTime: new Date(yesterday.setHours(13, 30, 0, 0)),
//       details: 'Almuerzo ayer',
//     },
//     {
//       employeeId: createdEmployees[2].id,
//       startTime: new Date(today.setHours(10, 15, 0, 0)),
//       endTime: new Date(today.setHours(10, 30, 0, 0)),
//       details: 'Break de café',
//     },
//     {
//       employeeId: createdEmployees[3].id,
//       startTime: new Date(dayBeforeYesterday.setHours(12, 15, 0, 0)),
//       endTime: new Date(dayBeforeYesterday.setHours(13, 15, 0, 0)),
//       details: 'Almuerzo anteayer',
//     },
//   ];

//   for (const breakItem of breakData) {
//     const created = await prisma.breaks.create({
//       data: breakItem,
//     });
//     console.log(`✅ Created break for employee ${breakItem.employeeId}`);
//   }

//   // Crear algunos logs de BREAK que correspondan a los breaks
//   console.log('🔄 Creating BREAK logs...');
//   const breakLogs = [
//     {
//       employeeId: createdEmployees[0].id,
//       LogType: LogType.BREAK,
//       createdAt: new Date(yesterday.setHours(12, 0, 0, 0)),
//       details: 'Inicio de break - almuerzo ayer',
//     },
//     {
//       employeeId: createdEmployees[1].id,
//       LogType: LogType.BREAK,
//       createdAt: new Date(yesterday.setHours(12, 30, 0, 0)),
//       details: 'Inicio de break - almuerzo ayer',
//     },
//   ];

//   for (const breakLog of breakLogs) {
//     const created = await prisma.employeeLogs.create({
//       data: breakLog,
//     });
//     console.log(`✅ Created BREAK log for employee ${breakLog.employeeId}`);
//   }

//   console.log('🎉 Seeding completed successfully!');
//   console.log('📊 Summary:');
//   console.log(`   - ${employees.length} employees created`);
//   console.log(`   - ${logData.length + breakLogs.length} logs created`);
//   console.log(`   - ${breakData.length} breaks created`);
// }

// main()
//   .then(async () => {
//     await prisma.$disconnect();
//   })
//   .catch(async (e) => {
//     console.error('❌ Error during seeding:', e);
//     await prisma.$disconnect();
//     process.exit(1);
//   });