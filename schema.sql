-- alquiler.alquiler_detalle definition

-- Drop table

-- DROP TABLE alquiler.alquiler_detalle;

CREATE TABLE alquiler.alquiler_detalle (
	id serial4 NOT NULL,
	observacion text NULL,
	precio numeric(10, 2) NOT NULL,
	cantidad int4 NOT NULL,
	cantidad_retornada int4 DEFAULT 0 NULL,
	fk_alquiler_id int4 NOT NULL,
	fk_equipo_id int4 NOT NULL,
	creado_por int4 NULL,
	modificado_por int4 NULL,
	eliminado_por int4 NULL,
	creado_en timestamp(6) NULL,
	modificado_en timestamp(6) NULL,
	eliminado_en timestamp(6) NULL,
	activo bool DEFAULT true NOT NULL,
	estado bool DEFAULT true NOT NULL,
	CONSTRAINT alquiler_detalle_pkey PRIMARY KEY (id)
);

-- alquiler.alquileres definition

-- Drop table

-- DROP TABLE alquiler.alquileres;

CREATE TABLE alquiler.alquileres (
	id serial4 NOT NULL,
	sub_total numeric(10, 2) NOT NULL,
	fk_persona_id int4 NOT NULL,
	p_estado_alquiler_id int4 NOT NULL,
	creado_por int4 NULL,
	modificado_por int4 NULL,
	eliminado_por int4 NULL,
	creado_en timestamp(6) NULL,
	modificado_en timestamp(6) NULL,
	eliminado_en timestamp(6) NULL,
	fecha_devolucion date NOT NULL,
	activo bool DEFAULT true NOT NULL,
	estado bool DEFAULT true NOT NULL,
	fecha_resolucion date NULL,
	CONSTRAINT alquileres_pkey PRIMARY KEY (id)
);

-- auth.parametros definition

-- Drop table

-- DROP TABLE auth.parametros;

CREATE TABLE auth.parametros (
	id serial4 NOT NULL,
	grupo varchar NOT NULL,
	nombre varchar NOT NULL,
	valor int4 NOT NULL,
	fk_persona_id int4 NULL,
	creado_por int4 NULL,
	modificado_por int4 NULL,
	eliminado_por int4 NULL,
	creado_en timestamp(6) NULL,
	modificado_en timestamp(6) NULL,
	eliminado_en timestamp(6) NULL,
	activo bool DEFAULT true NOT NULL,
	estado bool DEFAULT true NOT NULL,
	CONSTRAINT parametros_pkey PRIMARY KEY (id)
);

-- auth.persona_rol definition

-- Drop table

-- DROP TABLE auth.persona_rol;

CREATE TABLE auth.persona_rol (
	id serial4 NOT NULL,
	fk_persona_id int4 NULL,
	fk_rol_id int4 NULL,
	creado_por int4 NULL,
	modificado_por int4 NULL,
	eliminado_por int4 NULL,
	creado_en timestamp(6) NULL,
	modificado_en timestamp(6) NULL,
	eliminado_en timestamp(6) NULL,
	activo bool DEFAULT true NOT NULL,
	estado bool DEFAULT true NOT NULL,
	CONSTRAINT personal_rol_pk PRIMARY KEY (id)
);


-- auth.roles definition

-- Drop table

-- DROP TABLE auth.roles;

CREATE TABLE auth.roles (
	id serial4 NOT NULL,
	nombre varchar NOT NULL,
	fk_persona_id int4 NULL,
	creado_por int4 NULL,
	modificado_por int4 NULL,
	eliminado_por int4 NULL,
	creado_en timestamp(6) NULL,
	modificado_en timestamp(6) NULL,
	eliminado_en timestamp(6) NULL,
	activo bool DEFAULT true NOT NULL,
	estado bool DEFAULT true NOT NULL,
	CONSTRAINT roles_pk PRIMARY KEY (id)
);

-- auth.usuarios definition

-- Drop table

-- DROP TABLE auth.usuarios;

CREATE TABLE auth.usuarios (
	id serial4 NOT NULL,
	usuario varchar NOT NULL,
	"password" text NOT NULL,
	telefono varchar NULL,
	p_codigo_pais_id int4 NULL,
	fk_persona_id int4 NOT NULL,
	creado_por int4 NULL,
	modificado_por int4 NULL,
	eliminado_por int4 NULL,
	creado_en timestamp(6) NULL,
	modificado_en timestamp(6) NULL,
	eliminado_en timestamp(6) NULL,
	activo bool DEFAULT true NOT NULL,
	estado bool DEFAULT true NOT NULL,
	CONSTRAINT usuarios_pkey PRIMARY KEY (id)
);

-- mantenimiento.mantenimientos definition

-- Drop table

-- DROP TABLE mantenimiento.mantenimientos;

CREATE TABLE mantenimiento.mantenimientos (
	id serial4 NOT NULL,
	cantidad int4 NOT NULL,
	fk_alquiler_detalle_id int4 NULL,
	fk_equipo_id int4 NOT NULL,
	p_estado_mantenimiento_id int4 NOT NULL,
	creado_por int4 NULL,
	modificado_por int4 NULL,
	eliminado_por int4 NULL,
	creado_en timestamp(6) NULL,
	modificado_en timestamp(6) NULL,
	eliminado_en timestamp(6) NULL,
	fecha_resolucion date NULL,
	activo bool DEFAULT true NOT NULL,
	estado bool DEFAULT true NOT NULL,
	CONSTRAINT alquiler_detalle_pkey PRIMARY KEY (id)
);

-- personal.personas definition

-- Drop table

-- DROP TABLE personal.personas;

CREATE TABLE personal.personas (
	id serial4 NOT NULL,
	nombre varchar NOT NULL,
	apellido_paterno varchar NULL,
	apellido_materno varchar NULL,
	numero_documento varchar NULL,
	correo varchar NULL,
	direccion varchar NULL,
	p_documento_id int4 NULL,
	creado_por int4 NULL,
	modificado_por int4 NULL,
	eliminado_por int4 NULL,
	creado_en timestamp(6) NULL,
	modificado_en timestamp(6) NULL,
	eliminado_en timestamp(6) NULL,
	activo bool DEFAULT true NOT NULL,
	estado bool DEFAULT true NOT NULL,
	CONSTRAINT personas_pkey PRIMARY KEY (id)
);

-- punto.categorias definition

-- Drop table

-- DROP TABLE punto.categorias;

CREATE TABLE punto.categorias (
	id serial4 NOT NULL,
	nombre varchar NOT NULL,
	nivel int4 DEFAULT 0 NULL,
	orden int4 DEFAULT 1 NULL,
	fk_persona_id int4 NULL,
	parent_id int4 NULL,
	creado_por int4 NULL,
	modificado_por int4 NULL,
	eliminado_por int4 NULL,
	creado_en timestamp(6) NULL,
	modificado_en timestamp(6) NULL,
	eliminado_en timestamp(6) NULL,
	activo bool DEFAULT true NOT NULL,
	estado bool DEFAULT true NOT NULL,
	CONSTRAINT categorias_pkey PRIMARY KEY (id)
);

-- punto.equipos definition

-- Drop table

-- DROP TABLE punto.equipos;

CREATE TABLE punto.equipos (
	id serial4 NOT NULL,
	nombre varchar NOT NULL,
	precio numeric(10, 2) NOT NULL,
	stock int4 DEFAULT 0 NOT NULL,
	stock_disponible int4 DEFAULT 0 NOT NULL,
	orden int4 DEFAULT 1 NULL,
	fk_categoria_id int4 NOT NULL,
	fk_persona_id int4 NULL,
	fk_foto_id int4 NULL,
	creado_por int4 NULL,
	modificado_por int4 NULL,
	eliminado_por int4 NULL,
	creado_en timestamp(6) NULL,
	modificado_en timestamp(6) NULL,
	eliminado_en timestamp(6) NULL,
	activo bool DEFAULT true NOT NULL,
	estado bool DEFAULT true NOT NULL,
	CONSTRAINT equipos_pkey PRIMARY KEY (id)
);