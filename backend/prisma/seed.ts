import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

function randomId() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

async function main() {
  // Clean tables in order
  await prisma.applicant.deleteMany();
  await prisma.jobPosition.deleteMany();
  await prisma.recruiter.deleteMany();

  // Seed recruiters
  const recruiters = await prisma.recruiter.createMany({
    data: [
      { id: 'r1', firstName: 'Alex', lastName: 'Garcia' },
      { id: 'r2', firstName: 'Sofia', lastName: 'Martinez' },
      { id: 'r3', firstName: 'Liam', lastName: 'Nguyen' },
    ],
    skipDuplicates: true,
  });

  // Seed job positions
  await prisma.jobPosition.createMany({
    data: [
      { id: 'j1', title: 'Senior Full Stack Engineer', description: 'Build and deliver high quality features across the stack.', technologies: ['React','TypeScript','Node.js','PostgreSQL','CI/CD'] },
      { id: 'j2', title: 'Data Engineer', description: 'Design data pipelines and analytics foundations.', technologies: ['Python','Airflow','Spark','AWS','DBT'] },
      { id: 'j3', title: 'DevOps Engineer', description: 'Own infrastructure automation and reliability.', technologies: ['Kubernetes','Terraform','Grafana','Prometheus','Azure'] },
    ],
    skipDuplicates: true,
  });

  // Seed applicants linked to recruiters
  // Helper arrays for random generation
  const studyPool = ['Computer Science','Data Engineering','Software Engineering','Information Systems','Business Analytics'];
  const diplomaPool = ['BSc Computer Science','MSc Data Engineering','BEng Software Engineering','PhD AI','Bootcamp FullStack'];
  const workPool = ['3 years React at Acme','5 years ETL and warehousing','Internship K8s automation','2 years Node microservices','4 years Data Pipelines'];
  const roles = ['Frontend Engineer','Backend Engineer','Data Engineer','DevOps Engineer','Full Stack Engineer'];
  const seniorities = ['Junior','Mid-Level','Senior'];

  const applicantBatch = Array.from({ length: 40 }).map((_, i) => {
    const recruiterId = i % 3 === 0 ? 'r1' : i % 3 === 1 ? 'r2' : 'r3';
    return {
      id: randomId(),
      recruiterId,
      firstName: `First${i}`,
      lastName: `Last${i}`,
      email: `user${i}@example.com`,
      phone: `+1 555 000 ${String(1000 + i)}`,
      role: roles[i % roles.length],
      seniorityLevel: seniorities[i % seniorities.length],
      postalAddress: `${i} Main Street, City`,
      studies: [studyPool[i % studyPool.length]],
      diplomas: [diplomaPool[i % diplomaPool.length]],
      workExperiences: [workPool[i % workPool.length]],
    };
  });

  await prisma.applicant.createMany({ data: applicantBatch, skipDuplicates: true });

  console.log('Seed completed');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
