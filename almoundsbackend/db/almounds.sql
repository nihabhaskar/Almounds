CREATE TABLE "USER" (
	"id" serial NOT NULL,
	"username" VARCHAR(255) NOT NULL UNIQUE,
	"password" VARCHAR(255) NOT NULL,
	"first_name" VARCHAR(255) NOT NULL,
	"last_name" VARCHAR(255) NOT NULL,
	"role" VARCHAR(255) NOT NULL,
	"language" VARCHAR(255) NOT NULL,
	"logged_in" BOOLEAN NOT NULL,
	CONSTRAINT "USER_pk" PRIMARY KEY ("id")
) WITH (
  OIDS=FALSE
);

CREATE TABLE "GRID" (
	"id" serial NOT NULL,
	"cells" integer NOT NULL,
	"is_deleted" BOOLEAN NOT NULL,
	"location" VARCHAR(255) NOT NULL,
	"rows" integer NOT NULL,
	"columns" integer NOT NULL,
	CONSTRAINT "GRID_pk" PRIMARY KEY ("id")
) WITH (
  OIDS=FALSE
);

CREATE TABLE "GRID_CELL" (
	"id" serial NOT NULL,
	"grid" integer NOT NULL,
	"row" integer NOT NULL,
	"col" integer NOT NULL,
	"block" VARCHAR(255) NOT NULL,
	"fullness" integer NOT NULL,
	"curr_grower" VARCHAR(255) NOT NULL,
	"curr_almond" VARCHAR(255) NOT NULL,
	"curr_field" VARCHAR(255) NOT NULL,
	"curr_handler" VARCHAR(255) NOT NULL,
	"inshell" BOOLEAN NOT NULL,
	"is_deleted" BOOLEAN NOT NULL,
	CONSTRAINT "GRID_CELL_pk" PRIMARY KEY ("id")
) WITH (
  OIDS=FALSE
);


CREATE TABLE "ELEVATOR" (
	"id" serial NOT NULL,
	"grid_cell" integer NOT NULL,
	"is_available" BOOLEAN NOT NULL,
	CONSTRAINT "ELEVATOR_pk" PRIMARY KEY ("id")
) WITH (
  OIDS=FALSE
);

CREATE TABLE "LOAD_INFO" (
	"id" serial NOT NULL,
	"grower" VARCHAR(255) NOT NULL,
	"almond_type" VARCHAR(255) NOT NULL,
	"field" VARCHAR(255) NOT NULL,
	"initial_weight" FLOAT NOT NULL,
	"final_weight" FLOAT NOT NULL,
	"date_entered" TIME NOT NULL,
	"license_plate" VARCHAR(255) NOT NULL,
	"huller_ticket" VARCHAR(255) NOT NULL,
	"is_dropped_off" BOOLEAN NOT NULL,
	"assigned_to" integer,
	"cell" integer,
	CONSTRAINT "LOAD_INFO_pk" PRIMARY KEY ("id")
) WITH (
  OIDS=FALSE
);

CREATE TABLE "ADMIN" (
	"id" serial NOT NULL,
	"email" VARCHAR(255) NOT NULL,
	CONSTRAINT "ADMIN_pk" PRIMARY KEY ("id")
) WITH (
  OIDS=FALSE
);

ALTER TABLE "GRID_CELL" ADD CONSTRAINT "GRID_CELL_fk0" FOREIGN KEY ("grid") REFERENCES "GRID"("id");
ALTER TABLE "ELEVATOR" ADD CONSTRAINT "ELEVATOR_fk0" FOREIGN KEY ("grid_cell") REFERENCES "GRID_CELL"("id");
ALTER TABLE "LOAD_INFO" ADD CONSTRAINT "LOAD_INFO_fk0" FOREIGN KEY ("assigned_to") REFERENCES "USER"("id");
ALTER TABLE "LOAD_INFO" ADD CONSTRAINT "LOAD_INFO_fk1" FOREIGN KEY ("cell") REFERENCES "GRID_CELL"("id");


INSERT INTO "GRID" (cells, location, rows, columns, is_deleted) values (100, 'north', 10, 10, FALSE);
INSERT INTO "GRID_CELL" (grid, row, col,block, fullness, curr_grower, curr_almond, curr_field, curr_handler, inshell, is_deleted) values (1, 2, 3, '4',0, 'eric', 'almond', 'field', 'handler',TRUE, FALSE);
INSERT INTO "ELEVATOR" (grid_cell, is_available) values (1, TRUE);

INSERT INTO "USER" (username, password, first_name, last_name, role, language, logged_in) values ('sbalasa', 'password', 'Sravya', 'Balasa', 'admin', 'spanish', FALSE);
INSERT INTO "USER" (username, password, first_name, last_name, role, language, logged_in) values ('nmtaylor', 'password', 'Nick', 'Taylor', 'escort', 'english', FALSE);
INSERT INTO "USER" (username, password, first_name, last_name, role, language, logged_in) values ('sccontre', 'password', 'Simonne', 'Contreras', 'scaler', 'spanish', FALSE);

INSERT INTO "ADMIN" (email) values ('sbalasa@ucsd.edu');
INSERT INTO "ADMIN" (email) values ('tmeng@ucsd.edu');
INSERT INTO "ADMIN" (email) values ('nmtaylor@ucsd.edu');
