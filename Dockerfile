FROM public.ecr.aws/docker/library/node:20-alpine

workdir /app

copy package*.json tsconfig.json ./
copy prisma/ ./prisma/
copy schema.sql schema-cliente.sql ./
copy src/ ./src/

run npm install --legacy-peer-deps 
run npx prisma generate
run npm run build

# copy /src /app/src


expose 3000

cmd ["npm","run","start:prod"]