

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