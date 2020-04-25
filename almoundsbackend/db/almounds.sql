CREATE TABLE "USER" (
	"id" integer NOT NULL,
	"email" VARCHAR(255) NOT NULL,
	"password" VARCHAR(255) NOT NULL,
	"first_name" VARCHAR(255) NOT NULL,
	"last_name" VARCHAR(255) NOT NULL,
	"phone_number" VARCHAR(255) NOT NULL,
	"role" VARCHAR(255) NOT NULL,
	"language" VARCHAR(255) NOT NULL,
	CONSTRAINT "USER_pk" PRIMARY KEY ("email")
) WITH (
  OIDS=FALSE
);

CREATE TABLE "GRID" (
	"id" integer NOT NULL,
	"cells" integer NOT NULL,
	"field_location" VARCHAR(255) NOT NULL,
	"rows" integer NOT NULL,
	"columns" integer NOT NULL,
	CONSTRAINT "GRID_pk" PRIMARY KEY ("id")
) WITH (
  OIDS=FALSE
);

CREATE TABLE "ROLE" (
	"id" serial NOT NULL,
	"admin" BOOLEAN NOT NULL,
	"escort" BOOLEAN NOT NULL,
	"scaler" BOOLEAN NOT NULL,
	CONSTRAINT "ROLE_pk" PRIMARY KEY ("id")
) WITH (
  OIDS=FALSE
);

CREATE TABLE "GRID_CELL" (
	"id" integer NOT NULL,
	"grid" integer NOT NULL,
	"row" integer NOT NULL,
	"column" integer NOT NULL,
	"fullness" integer NOT NULL,
	"curr_grower" VARCHAR(255) NOT NULL,
	"curr_almond" VARCHAR(255) NOT NULL,
	CONSTRAINT "GRID_CELL_pk" PRIMARY KEY ("id")
) WITH (
  OIDS=FALSE
);

CREATE TABLE "ELEVATOR" (
	"id" integer NOT NULL,
	"grid_cell" integer NOT NULL,
	"is_available" BINARY NOT NULL,
	CONSTRAINT "ELEVATOR_pk" PRIMARY KEY ("id")
) WITH (
  OIDS=FALSE
);

CREATE TABLE "LOAD_INFO" (
	"id" serial NOT NULL,
	"license_plate" VARCHAR(255) NOT NULL,
	"date_entered" TIME NOT NULL,
	"almond_type" VARCHAR(255) NOT NULL,
	"grower" VARCHAR(255) NOT NULL,
	"cell" integer NOT NULL,
	"huller_ticket" VARCHAR(255) NOT NULL,
	"initial_weight" FLOAT NOT NULL,
	"final_weight" FLOAT NOT NULL,
	"is_assigned" BINARY NOT NULL,
	"is_dropped_off" BINARY NOT NULL,
	CONSTRAINT "LOAD_INFO_pk" PRIMARY KEY ("id")
) WITH (
  OIDS=FALSE
);

ALTER TABLE "USER" ADD CONSTRAINT "USER_fk0" FOREIGN KEY ("role") REFERENCES "ROLE"("id");
ALTER TABLE "GRID_CELL" ADD CONSTRAINT "GRID_CELL_fk0" FOREIGN KEY ("grid") REFERENCES "GRID"("id");
ALTER TABLE "ELEVATOR" ADD CONSTRAINT "ELEVATOR_fk0" FOREIGN KEY ("grid_cell") REFERENCES "GRID_CELL"("id");
ALTER TABLE "LOAD_INFO" ADD CONSTRAINT "LOAD_INFO_fk0" FOREIGN KEY ("cell") REFERENCES "GRID_CELL"("id");

