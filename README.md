<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="50" alt="Nest Logo" /></a>
</p>

## 📌 Índices

### 🔍 Consultar versiones de un paquete

```bash
npm view paquete versions
npm view paquete versions

npm install @nestjs/swagger --legacy-peer-deps
npm install class-validator --legacy-peer-deps
npm install class-transformer --legacy-peer-deps
npm install @nestjs/axios --legacy-peer-deps
npm install axios --legacy-peer-deps
npm install @nestjs/config --legacy-peer-deps
npm install dotenv --legacy-peer-deps
npm install exceljs --legacy-peer-deps
npm install @nestjs/passport --legacy-peer-deps
npm install passport-jwt --legacy-peer-deps
npm install bcryptjs --legacy-peer-deps
npm install @nestjs/jwt --legacy-peer-deps
npm install passport --legacy-peer-deps
npm install uuid --legacy-peer-deps
npm install puppeteer --legacy-peer-deps
npm install handlebars --legacy-peer-deps
npm install moment-timezone --legacy-peer-deps

npm install @nestjs/cache-manager cache-manager cache-manager-redis-yet --legacy-peer-deps

npm install prisma --save-dev --legacy-peer-deps
npm install @prisma/client --legacy-peer-deps
```

## PRISMA

```bash
npm install prisma --save-dev
npm install -g @prisma/client
npx prisma init
npx prisma migrate dev --name init // Migrar modelos a base de datos
npx prisma generate
npx prisma db pull // Jalar entidades
npx prisma migrate reset //
```

### ⚒️ Nomenclaturas

1. [Documentar un DTO](#️-documentar-un-dto)

## Descripcion

[Nest](https://github.com/nestjs/nest) framework de TypeScript, proyecto base configurado para crear proyectos.

## Instalación

```bash
$ npm install
```

## Ejecutar la app

```bash
# desarrollo
$ npm run start

# modo watch
$ npm run start:dev

# modo producción
$ npm run start:prod
```

## Soporte

Nest es un proyecto de código abierto con licencia MIT.

## Mantente en Contacto

- Autor - [Richard Anthony Huamán Gómez]()
- Email - [richard21hg92@gmail.com](richard21hg92@gmail.com)

## Licencia

Nest utiliza la licencia [MIT licensed](LICENSE).

## Despliegue

1. Ejecutar el docker-compose para levantar el contenedor

```
docker compose up -d sass_postgres_monolito
# opcion indicando uso de variable de entorno
docker compose --env-file .env up -d
#opcion para reconstruir imagen y forzar la recreacion del contenedor,
# Nota: agregar el archivo de variable de entorno
docker compose up --build --force-recreate -d
```

2. Ejecutar el procedimiento almacenado, ubicado en el archivo "sql-procedures.md"
3. Contraseña por defecto del administrador: 123456

```
$2b$10$rd.Sno/Q4pCGrMwclWIKAOIVdSNAfOKMeG5837.dGl6BzrlfPNPBq
```

## Lireria custom

```bash
# pegar el nombre de la libreria en el arhcivo package.json para referenica a la libreria local
"@richard_hg/libreria-base": "file:../lib-nestjs",
# libreria de npm
"@richard_hg/libreria-base": "^0.0.1",
# modo de instalacion
npm i @richard_hg/libreria-base --legacy-peer-deps
```

## Migraciones

## Crear

```
npm run typeorm migration:create path-to-migrations-dir/migrationName
npm run typeorm migration:create src/migrations/testMigration
```

## ejecutar

```
npm run typeorm migration:run -- -d path-to-datasource-config
npm run typeorm migration:run -- -d ormconfig.ts
```

## Modificar zona horaria en contenedor back

```
# Instala el paquete tzdata
apk add tzdata

# Configura la zona horaria a America/Lima
cp /usr/share/zoneinfo/America/Lima /etc/localtime
echo "America/Lima" > /etc/timezone

# Verifica la configuración actual xxx
date
```

#dummy

# 🕰️ Documentar un DTO

En este apartado se indicarán las métricas a seguir para documentar DTO's (en este proyecto).

## 📌 Documentar un DTO - Índice

1. [Descripción General](#-documentar-un-dto---descripción-general)
1. [Ejemplo de formato](#-documentar-un-dto---ejemplo-de-formato)

## 🌐 Documentar un DTO - Descripción General

El `Formato` proporciona:

- Claridad en campos de entidades.
- Mayor organización.

## 🧩 Documentar un DTO - Ejemplo de formato

```typescript
export class CustomDto {
  @ApiProperty({
    description: `Descripcion breve del campo. 
  - Debe ser cadena`,
    example: 'prueba',
    required: true, // IsNotEmpty
    required: false, // IsOptional
    type: String,
    minLength: 3,
    maxLength: 255,
  })
  @IsOptional({ message: 'campoString es opcional' })
  @IsNotEmpty({ message: 'campoString es requerido' })
  @IsString({ message: 'campoString debe ser cadena' })
  @Length(3, 255, { message: 'campoString debe ser de longitud (3-255)' })
  @MinLength(3, { message: 'campoString debe ser de longitud minima de 3' })
  @MaxLength(3, { message: 'campoString debe ser de longitud maxima de 3' })
  campoString: string;

  @ApiProperty({
    description: `Descripcion breve del campo. 
  - Debe ser cadena
  - Debe ser de tipo correo`,
    example: 'prueba@gmail.com',
    required: true, // IsNotEmpty
    required: false, // IsOptional
    type: String,
    minLength: 6,
    maxLength: 255,
  })
  @IsOptional({ message: 'campoEmail es opcional' })
  @IsNotEmpty({ message: 'campoEmail es requerido' })
  @IsEmail({}, { message: 'campoEmail debe ser email' })
  @Length(6, 255, { message: 'campoEmail debe ser de longitud (6-255)' })
  @MinLength(3, { message: 'campoEmail debe ser de longitud minima de 3' })
  @MaxLength(3, { message: 'campoEmail debe ser de longitud maxima de 3' })
  campoEmail: string;

  @ApiProperty({
    description: `Descripcion breve del campo. 
  - Debe ser UUID`,
    example: '123e4567-e89b-12d3-a456-426614174000',
    required: true, // IsNotEmpty
    required: false, // IsOptional
    type: String,
    format: 'uuid',
  })
  @IsOptional({ message: 'campoUUID es opcional' })
  @IsNotEmpty({ message: 'campoUUID es requerido' })
  @IsUUID(4, {
    message: 'campoUUID debe ser un UUID versión 4 válido',
  })
  campoUUID: string;

  @ApiProperty({
    description: `Descripcion breve del campo. 
  - Debe ser de CustomEnum`,
    example: 1,
    required: true, // IsNotEmpty
    required: false, // IsOptional
    type: Number,
  })
  @IsOptional({ message: 'campoEnum es opcional' })
  @IsNotEmpty({ message: 'campoEnum es requerido' })
  @IsEnum(CustomEnum, { message: 'campoEnum debe ser de CustomEnum' })
  campoEnum: number;

  @ApiProperty({
    description: `Descripcion breve del campo. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: true, // IsNotEmpty
    required: false, // IsOptional
    type: Number,
    minimum: 1,
    maximum: 1,
  })
  @IsOptional({ message: 'campoNumber es opcional' })
  @IsNotEmpty({ message: 'campoNumber es requerido' })
  @IsNumber({}, { message: 'campoNumber debe ser numerico' })
  @IsPositive({ message: 'campoNumber debe ser numérico positivo' })
  @Min(1, { message: 'campoNumber debe ser minimo 1' })
  @Max(1, { message: 'campoNumber debe ser maximo 1' })
  campoNumber: number;

  @ApiProperty({
    description: `Descripcion breve del campo. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: true, // IsNotEmpty
    required: false, // IsOptional
    type: Number,
    minimum: 1,
    maximum: 1,
    format: 'decimal',
    multipleOf: 0.0000000001, // Para precisión de 10 decimales
  })
  @IsOptional({ message: 'campoDecimal es opcional' })
  @IsNotEmpty({ message: 'campoDecimal es requerido' })
  @IsNumber(
    { maxDecimalPlaces: 10 },
    { message: 'campoDecimal debe ser numérico con hasta 10 decimales' },
  )
  @IsPositive({ message: 'campoDecimal debe ser numérico positivo' })
  @Min(1, { message: 'campoDecimal debe ser minimo 1' })
  @Max(1, { message: 'campoDecimal debe ser maximo 1' })
  campoDecimal: number;

  @ApiProperty({
    description: `Descripcion breve del campo. 
  - Debe ser boolean`,
    example: true,
    required: true, // IsNotEmpty
    required: false, // IsOptional
    type: Boolean,
  })
  @IsOptional({ message: 'campoBoolean es opcional' })
  @IsNotEmpty({ message: 'campoBoolean es requerido' })
  @IsBoolean({ message: 'campoBoolean debe ser booleano' })
  @Transform(({ value }) => value === 'true' || value === true)
  @Transform(({ obj }) => obj?.campoBoolean === 'true' || obj?.campoBoolean === true)
  campoBoolean?: boolean;

  @ApiProperty({
    description: `Descripcion breve del campo. 
  - Debe ser Object`,
    example: {},
    required: true, // IsNotEmpty
    required: false, // IsOptional
    type: Object,
  })
  @IsOptional({ message: 'campoObject es opcional' })
  @IsNotEmpty({ message: 'campoObject es requerido' })
  @ValidateNested({ message: 'Datos de campoObject no son validos' })
  @Type(() => Object)
  campoObject: Object;

  @ApiProperty({
    description: `Descripcion breve del campo. 
  - Debe ser ['string1', 'string2']`,
    example: 'string1',
    required: true, // IsNotEmpty
    required: false, // IsOptional
    type: String,
  })
  @IsOptional({ message: 'campoArrayString es opcional' })
  @IsNotEmpty({ message: 'campoArrayString es requerido' })
  @IsIn(['string1', 'string2'], {
    message: `campoArrayString debe ser ['string1', 'string2']`,
  })
  campoArrayString: string;

  @ApiProperty({
    description: `Descripcion breve del campo. 
      - Debe ser un array de objetos Object
      - Mínimo 1 item requerido
      - Máximo 100 items permitidos`,
    example: [{}],
    required: true, // IsNotEmpty
    required: false, // IsOptional
    type: [Object], // Notación array para Swagger
    isArray: true, // Especifica que es un array
  })
  @IsOptional({ message: 'campoArrayObject es opcional' })
  @IsNotEmpty({ message: 'campoArrayObject es requerido' })
  @IsArray({ message: 'campoArrayObject debe ser array' })
  @ArrayMinSize(1, { message: 'campoArrayObject debe incluir al menos 1 item' })
  @ArrayMaxSize(100, {
    message: 'campoArrayObject no puede exceder los 100 items',
  })
  @ValidateNested({
    each: true, // Validar cada elemento del array
    message: 'Item(s) de campoArrayObject no son validos',
  })
  @Type(() => Object) // Transforma cada elemento
  campoArrayObject: Object[];

  @ApiProperty({
    description: `Descripcion breve del campo. 
      - Debe ser un array de Number
      - Mínimo 1 item requerido`,
    example: [{}],
    required: true, // IsNotEmpty
    required: false, // IsOptional
    type: [Number], // Notación array para Swagger
    isArray: true, // Especifica que es un array
  })
  @IsOptional({ message: 'campoArrayPrimitivo es opcional' })
  @IsNotEmpty({ message: 'campoArrayPrimitivo es requerido' })
  @IsArray({ message: 'campoArrayPrimitivo debe ser array' })
  @ArrayMinSize(1, {
    message: 'campoArrayPrimitivo debe incluir al menos 1 item',
  })
  @ArrayMaxSize(100, {
    message: 'campoArrayPrimitivo no puede exceder los 100 items',
  })
  @Type(() => Number) // Transforma cada elemento
  campoArrayPrimitivo: number[];

  @ApiProperty({
    description: `Descripcion breve del campo. 
  - Debe ser una fecha válida
  - Formato: YYYY-MM-DD`,
    example: '2023-12-31', // Ejemplo claro de formato ISO
    required: true, // IsNotEmpty
    required: false, // IsOptional
    type: Date,
    format: 'date',
  })
  @IsOptional({ message: 'campoDate es opcional' })
  @IsNotEmpty({ message: 'campoDate es requerido' })
  @IsDate({ message: 'campoDate debe ser fecha' })
  @MinDate(new Date(), {
    message: 'campoDate debe ser posterior a hoy',
  })
  @MaxDate(new Date('2024-12-31'), {
    message: 'campoDate no puede ser posterior al 2024-12-31',
  })
  @Transform(({ value }) => new Date(value)) // Transforma strings a Date
  campoDate?: Date;

  @ApiProperty({
    description: `Descripcion breve del campo. 
  - Debe ser una fecha válida
  - Formato: YYYY-MM-DD`,
    example: '2023-12-31',
    required: true, // IsNotEmpty
    required: false, // IsOptional
    type: String,
  })
  @IsOptional({ message: 'campoFechaString es opcional' })
  @IsNotEmpty({ message: 'campoFechaString es requerido' })
  @IsDateString(
    {},
    { message: 'Formato de campoFechaString inválido. Use YYYY-MM-DD' },
  )
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'Formato de campoFechaString inválido. Use YYYY-MM-DD',
  })
  campoFechaString: string;

  @ApiProperty({
    description: `Descripcion breve del campo. 
  - Debe ser una hora válida
  - Formato: HH:mm:ss`,
    example: '14:30:00',
    required: true, // IsNotEmpty
    required: false, // IsOptional
    type: String,
  })
  @IsOptional({ message: 'campoHoraString es opcional' })
  @IsNotEmpty({ message: 'campoHoraString es requerido' })
  @Matches(/^([01]?[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]$/, {
    message: 'Formato de campoHoraString inválido. Use HH:mm:ss',
  })
  campoHoraString: string;

  @ApiProperty({
    description: 'Imagen(campoImagenBase64) en formato base64',
    example: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQ...',
    required: true, // IsNotEmpty
    required: false, // IsOptional
    type: String,
  })
  @IsOptional({ message: 'campoImagenBase64 es opcional' })
  @IsNotEmpty({ message: 'campoImagenBase64 es requerida' })
  @IsString({ message: 'La campoImagenBase64 debe ser una cadena base64' })
  @Matches(/^data:image\/(jpeg|png|gif|jpg);base64,[A-Za-z0-9+/]+={0,2}$/, {
    message:
      'Formato de campoImagenBase64 inválido. Use base64 con prefijo válido (jpeg, png, gif, jpg)',
  })
  campoImagenBase64: string;
}
```
# test comment