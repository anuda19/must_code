import { ALL_PERMISSIONS, PERMISSIONS } from "../constant/permissions";
import { PrismaService } from "./prisma.service";


const prisma = new PrismaService();

const DEFAULT_ROLES = [
  {
    name: 'SUPER_ADMIN',
    description: 'Full access to all administrative features',
    permissions: ALL_PERMISSIONS,
  },
  {
    name: 'ADMIN',
    description: 'General administrative access',
    permissions: [
      PERMISSIONS.DASHBOARD_READ,
      PERMISSIONS.USERS_READ,
      PERMISSIONS.USERS_ASSIGN_ROLES,
      PERMISSIONS.ROLES_READ,
      PERMISSIONS.QUESTIONS_READ,
      PERMISSIONS.QUESTIONS_CREATE,
      PERMISSIONS.QUESTIONS_UPDATE,
      PERMISSIONS.QUESTIONS_DELETE,
      PERMISSIONS.QUESTIONS_PUBLISH,
      PERMISSIONS.ASSESSMENTS_READ,
      PERMISSIONS.ASSESSMENTS_CREATE,
      PERMISSIONS.ASSESSMENTS_UPDATE,
      PERMISSIONS.ASSESSMENTS_DELETE,
      PERMISSIONS.SUBMISSIONS_READ,
      PERMISSIONS.SUBMISSIONS_REVIEW,
      PERMISSIONS.SUBMISSIONS_EVALUATE,
    ],
  },
  {
    name: 'QUESTION_MANAGER',
    description: 'Manage technical assessment questions',
    permissions: [
      PERMISSIONS.DASHBOARD_READ,
      PERMISSIONS.QUESTIONS_READ,
      PERMISSIONS.QUESTIONS_CREATE,
      PERMISSIONS.QUESTIONS_UPDATE,
      PERMISSIONS.QUESTIONS_DELETE,
      PERMISSIONS.QUESTIONS_PUBLISH,
    ],
  },
  {
    name: 'REVIEWER',
    description: 'Review assessment submissions',
    permissions: [
      PERMISSIONS.DASHBOARD_READ,
      PERMISSIONS.SUBMISSIONS_READ,
      PERMISSIONS.SUBMISSIONS_REVIEW,
    ],
  },
  {
    name: 'ASSESSMENT_MANAGER',
    description: 'Manage technical assessments',
    permissions: [
      PERMISSIONS.DASHBOARD_READ,
      PERMISSIONS.ASSESSMENTS_READ,
      PERMISSIONS.ASSESSMENTS_CREATE,
      PERMISSIONS.ASSESSMENTS_UPDATE,
      PERMISSIONS.ASSESSMENTS_DELETE,
      PERMISSIONS.SUBMISSIONS_READ,
    ],
  },
];

async function seed() {
  console.log('Seeding permissions...');

  for (const key of ALL_PERMISSIONS) {
    await prisma.permission.upsert({
      where: { key },
      update: {},
      create: {
        key,
        description: key
          .split('.')
          .join(' ')
          .replace(/\b\w/g, (char) => char.toUpperCase()),
      },
    });
  }

  console.log('Seeding roles...');

  for (const roleData of DEFAULT_ROLES) {
    const role = await prisma.role.upsert({
      where: { name: roleData.name },
      update: {
        description: roleData.description,
      },
      create: {
        name: roleData.name,
        description: roleData.description,
      },
    });

    const permissions = await prisma.permission.findMany({
      where: {
        key: { in: roleData.permissions },
      },
      select: { id: true },
    });

    await prisma.$transaction(async (tx) => {
      await tx.rolePermission.deleteMany({
        where: { roleId: role.id },
      });

      await tx.rolePermission.createMany({
        data: permissions.map((permission) => ({
          roleId: role.id,
          permissionId: permission.id,
        })),
        skipDuplicates: true,
      });
    });

    console.log(`Seeded ${role.name}`);
  }

  console.log('RBAC seeding completed');
}

seed()
  .catch((error) => {
    console.error('RBAC seeding failed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.onModuleDestroy();
  });