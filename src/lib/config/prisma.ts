// import { PrismaClient } from "@prisma/client";
// import { PrismaPg } from "@prisma/adapter-pg";

// const prismaClientSingleton = () => {
//     const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });

//     return new PrismaClient({ adapter, log: process.env.NODE_ENV === "production" ? ["error", "warn"] : ["query", "error", "warn"] });
// };

// declare global {
//     var prismaGlobal: undefined | ReturnType<typeof prismaClientSingleton>;
// }

// const prisma = globalThis.prismaGlobal ?? prismaClientSingleton();

// export default prisma;

// if (process.env.NODE_ENV !== "production") globalThis.prismaGlobal = prisma;

import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const prismaClientSingleton = () => {
    // 1. Create the pg Pool first
    const pool = new Pool({ connectionString: process.env.DATABASE_URL });

    // 2. Pass the pool to the adapter
    const adapter = new PrismaPg(pool);

    // 3. Initialize Prisma with the adapter
    return new PrismaClient({
        adapter,
        log: process.env.NODE_ENV === "production" ? ["error", "warn"] : ["query", "error", "warn"],
    });
};

declare global {
    // Note: using 'var' is correct here for global augmentation
    var prismaGlobal: undefined | ReturnType<typeof prismaClientSingleton>;
}

const prisma = globalThis.prismaGlobal ?? prismaClientSingleton();

export default prisma;

if (process.env.NODE_ENV !== "production") globalThis.prismaGlobal = prisma;
