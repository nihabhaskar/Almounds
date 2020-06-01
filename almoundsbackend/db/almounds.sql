CREATE TABLE "USER" (
	"id" serial NOT NULL,
	"username" VARCHAR(255) NOT NULL UNIQUE,
	"password" VARCHAR(255) NOT NULL,
	"first_name" VARCHAR(255) NOT NULL,
	"last_name" VARCHAR(255) NOT NULL,
	"role" VARCHAR(255) NOT NULL,
	"language" VARCHAR(255) NOT NULL,
	"logged_in" BOOLEAN NOT NULL,
	"is_deleted" BOOLEAN NOT NULL,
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
	"algo_fullness" integer NOT NULL,
	"curr_grower" VARCHAR(255),
	"curr_almond" VARCHAR(255),
	"curr_field" VARCHAR(255),
	"curr_handler" VARCHAR(255),
	"inshell" BOOLEAN,
	"is_deleted" BOOLEAN NOT NULL,
	CONSTRAINT "GRID_CELL_pk" PRIMARY KEY ("id")
) WITH (
  OIDS=FALSE
);


CREATE TABLE "ELEVATOR" (
	"id" serial NOT NULL,
	"grid_cell" integer NOT NULL,
	"is_available" BOOLEAN NOT NULL,
	"is_deleted" BOOLEAN NOT NULL,
	CONSTRAINT "ELEVATOR_pk" PRIMARY KEY ("id")
) WITH (
  OIDS=FALSE
);

CREATE TABLE "LOAD_INFO" (
	"id" serial NOT NULL,
	"grower" VARCHAR(255) NOT NULL,
	"almond_type" VARCHAR(255) NOT NULL,
	"field" VARCHAR(255) NOT NULL,
	"handler" VARCHAR(255) NOT NULL,
	"inshell" BOOLEAN NOT NULL,
	"initial_weight" FLOAT NOT NULL,
	"final_weight" FLOAT NOT NULL,
	"total_weight" FLOAT NOT NULL,
	"date_entered" VARCHAR(255) NOT NULL,
	"license_plate" VARCHAR(255) NOT NULL,
	"huller_ticket" VARCHAR(255) NOT NULL,
	"is_dropped_off" BOOLEAN NOT NULL,
	"is_deleted" BOOLEAN NOT NULL,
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


COPY "ADMIN" (id, email) FROM stdin;
1	sbalasa@ucsd.edu
2	tmeng@ucsd.edu
3	nmtaylor@ucsd.edu
\.

COPY "GRID" (id, cells, is_deleted, location, rows, columns) FROM stdin;
1	250	f	South	25	10
2	16	f	North	8	2
\.

COPY "GRID_CELL" (id, grid, "row", col, block, fullness, algo_fullness, curr_grower, curr_almond, curr_field, curr_handler, inshell, is_deleted) FROM stdin;
1	1	1	1	0	4	4	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	f	f
2	1	1	2	0	4	4	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	t	f
3	1	1	3	0	2	2	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	t	f
4	1	2	1	0	4	4	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	f	f
5	1	2	2	0	4	4	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	t	f
6	1	3	1	0	4	4	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	t	f
7	1	3	2	0	4	4	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	f	f
8	1	4	1	0	4	4	Haupt & Sons  Farms	Monterey	Horton #4	NSENFJTS1	t	f
9	1	4	2	0	4	4	Haupt & Sons  Farms	Monterey	Horton #4	NSENFJTS1	t	f
10	1	5	1	10	4	4	Haupt & Sons  Farms	Monterey	Horton #4	NSENFJTS1	t	f
11	1	5	2	10	3	3	Haupt & Sons  Farms	Monterey	Horton #4	NSENFJTS1	f	f
12	1	6	1	10	4	4	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	t	f
13	1	6	2	10	4	4	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	t	f
14	1	7	1	10	4	4	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	f	f
15	1	7	2	10	4	4	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	t	f
16	1	8	1	10	4	4	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	t	f
17	1	8	2	10	1	1	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	f	f
18	1	1	6	1	4	4	Burford Family Farming Co, LP	Ruby	10	NSENFJTS1	t	f
19	1	1	7	1	4	4	Burford Family Farming Co, LP	Ruby	10	NSENFJTS1	t	f
20	1	2	6	1	3	3	Burford Family Farming Co, LP	Ruby	10	NSENFJTS1	t	f
21	1	23	1	40	4	4	Terra Linda Farms	Aldrich	4065- Davis	NSENFJTS1	t	f
22	1	23	2	40	4	4	Terra Linda Farms	Aldrich	4065- Davis	NSENFJTS1	f	f
23	1	24	1	40	4	4	Terra Linda Farms	Aldrich	4065- Davis	NSENFJTS1	f	f
24	1	24	2	40	4	4	Terra Linda Farms	Aldrich	4065- Davis	NSENFJTS1	f	f
25	1	25	1	50	4	4	Terra Linda Farms	Aldrich	3011-11-01 00:00:00	NSENFJTS1	t	f
26	1	25	2	50	4	4	Terra Linda Farms	Aldrich	3011-11-01 00:00:00	NSENFJTS1	f	f
27	1	25	3	50	2	2	Terra Linda Farms	Aldrich	3011-11-01 00:00:00	NSENFJTS1	t	f
28	1	24	3	40	3	3	Rodrigues Family Limited Partnership	Aldrich	Conejo	NSENFJTS1	f	f
29	1	10	4	20	4	4	DLM Partners	Butte/Padre	Brooks 67-B	NSENFJTS1	t	f
30	1	10	5	21	4	4	DLM Partners	Butte/Padre	Brooks 67-B	NSENFJTS1	t	f
31	1	11	4	20	4	4	DLM Partners	Butte/Padre	Brooks 67-B	NSENFJTS1	t	f
32	1	11	5	21	1	1	DLM Partners	Butte/Padre	Brooks 67-B	NSENFJTS1	f	f
33	1	12	4	20	4	4	Hanumandla Reddy Family Trust	Butte/Padre	14	NSENFJTS1	t	f
34	1	12	5	21	2	2	Hanumandla Reddy Family Trust	Butte/Padre	14	NSENFJTS1	t	f
35	1	2	3	0	4	4	Motte Ranches Inc.	Monterey	319	NSENFJTS1	f	f
36	1	3	3	0	4	4	Motte Ranches Inc.	Monterey	319	NSENFJTS1	t	f
37	1	2	4	0	4	4	Motte Ranches Inc.	Monterey	319	NSENFJTS1	f	f
38	1	3	4	0	4	4	Motte Ranches Inc.	Monterey	319	NSENFJTS1	t	f
39	1	1	4	0	3	3	Motte Ranches Inc.	Monterey	319	NSENFJTS1	f	f
40	1	17	7	31	4	4	Samuelson, Ron	Wood Colony	westlawn # 2	NSENFJTS1	f	f
41	1	17	8	31	4	4	Samuelson, Ron	Wood Colony	westlawn # 3	NSENFJTS1	f	f
42	1	18	7	31	4	4	Samuelson, Ron	Wood Colony	westlawn # 4	NSENFJTS1	f	f
43	1	18	8	31	4	4	Samuelson, Ron	Wood Colony	westlawn # 5	NSENFJTS1	f	f
44	1	19	7	31	4	4	Samuelson, Ron	Wood Colony	westlawn # 6	NSENFJTS1	t	f
45	1	19	8	31	2	2	Samuelson, Ron	Wood Colony	westlawn # 7	NSENFJTS1	t	f
46	1	17	9	31	4	4	Harris, Greg or Denell	Wood Colony	Hanson Ranch	NSENFJTS1	f	f
47	1	17	10	32	4	4	Harris, Greg or Denell	Wood Colony	Hanson Ranch	NSENFJTS1	f	f
48	1	18	9	31	4	4	Harris, Greg or Denell	Wood Colony	Hanson Ranch	NSENFJTS1	t	f
49	1	18	10	32	1	1	Harris, Greg or Denell	Wood Colony	Hanson Ranch	NSENFJTS1	t	f
50	1	19	9	31	4	4	DeFreitas Farms, Inc.	Wood Colony	SP 60	NSENFJTS1	t	f
51	1	19	10	32	4	4	DeFreitas Farms, Inc.	Wood Colony	SP 61	NSENFJTS1	f	f
52	1	20	9	41	4	4	DeFreitas Farms, Inc.	Wood Colony	SP 62	NSENFJTS1	f	f
53	1	20	10	42	4	4	DeFreitas Farms, Inc.	Wood Colony	SP 63	NSENFJTS1	t	f
54	1	21	9	41	4	4	DeFreitas Farms, Inc.	Wood Colony	SP 64	NSENFJTS1	f	f
55	1	21	10	42	4	4	DeFreitas Farms, Inc.	Wood Colony	SP 65	NSENFJTS1	f	f
56	1	22	10	42	4	4	DeFreitas Farms, Inc.	Wood Colony	SP 66	NSENFJTS1	t	f
57	1	22	9	41	3	3	DeFreitas Farms, Inc.	Wood Colony	SP 67	NSENFJTS1	t	f
58	1	13	5	21	4	4	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	f
59	1	13	6	21	4	4	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	t	f
60	1	14	6	21	4	4	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	t	f
61	1	14	5	21	4	4	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	f
62	1	15	5	31	4	4	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	f
63	1	15	6	31	4	4	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	f
64	1	16	6	31	2	2	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	f
65	1	22	2	40	4	4	JSA Farms	Nonpareil	33-3N	NSENFJTS1	t	f
66	1	22	1	40	4	4	JSA Farms	Nonpareil	33-3N	NSENFJTS1	f	f
67	1	21	1	40	4	4	JSA Farms	Nonpareil	33-3N	NSENFJTS1	t	f
68	1	21	2	40	4	4	JSA Farms	Nonpareil	33-3N	NSENFJTS1	t	f
69	1	20	2	40	4	4	JSA Farms	Nonpareil	33-3N	NSENFJTS1	f	f
70	1	20	1	40	4	4	JSA Farms	Nonpareil	33-3N	NSENFJTS1	t	f
71	1	19	1	30	4	4	JSA Farms	Nonpareil	33-3N	NSENFJTS1	f	f
72	1	19	2	30	1	4	JSA Farms	Nonpareil	33-3N	NSENFJTS1	f	f
73	1	18	2	30	3	4	Terra Linda Farms	Nonpareil	480-Merry	NSENFJTS1	t	f
74	1	18	1	30	2	4	Terra Linda Farms	Nonpareil	480-Merry	NSENFJTS1	f	f
75	1	13	1	20	0	0	\N	\N	\N	\N	f	t
76	1	14	1	20	0	0	\N	\N	\N	\N	f	t
77	1	15	1	30	0	0	\N	\N	\N	\N	f	t
78	1	1	8	1	0	0	\N	\N	\N	\N	f	t
79	1	2	8	1	0	0	\N	\N	\N	\N	f	t
80	1	1	9	1	0	0	\N	\N	\N	\N	f	t
81	1	2	9	1	0	0	\N	\N	\N	\N	f	t
82	1	3	9	1	0	0	\N	\N	\N	\N	f	t
83	1	4	9	1	0	0	\N	\N	\N	\N	f	t
84	1	1	10	2	0	0	\N	\N	\N	\N	f	t
85	1	2	10	2	0	0	\N	\N	\N	\N	f	t
86	1	3	10	2	0	0	\N	\N	\N	\N	f	t
87	1	4	10	2	0	0	\N	\N	\N	\N	f	t
88	1	23	7	41	0	0	\N	\N	\N	\N	f	t
89	1	23	8	41	0	0	\N	\N	\N	\N	f	t
90	1	23	9	41	0	0	\N	\N	\N	\N	f	t
91	1	23	10	42	0	0	\N	\N	\N	\N	f	t
92	1	24	7	41	0	0	\N	\N	\N	\N	f	t
93	1	24	8	41	0	0	\N	\N	\N	\N	f	t
94	1	24	9	41	0	0	\N	\N	\N	\N	f	t
95	1	24	10	42	0	0	\N	\N	\N	\N	f	t
96	1	25	6	51	0	0	\N	\N	\N	\N	f	t
97	1	25	7	51	0	0	\N	\N	\N	\N	f	t
98	1	25	8	51	0	0	\N	\N	\N	\N	f	t
99	1	25	9	51	0	0	\N	\N	\N	\N	f	t
100	1	25	10	52	0	0	\N	\N	\N	\N	f	t
101	1	1	5	1	0	0	\N	\N	\N	\N	f	f
102	1	2	5	1	0	0	\N	\N	\N	\N	f	f
103	1	2	7	1	0	0	\N	\N	\N	\N	f	f
104	1	3	5	1	0	0	\N	\N	\N	\N	f	f
105	1	3	6	1	0	0	\N	\N	\N	\N	f	f
106	1	3	7	1	0	0	\N	\N	\N	\N	f	f
107	1	3	8	1	0	0	\N	\N	\N	\N	f	f
108	1	4	3	0	0	0	\N	\N	\N	\N	f	f
109	1	4	4	0	0	0	\N	\N	\N	\N	f	f
110	1	4	5	1	0	0	\N	\N	\N	\N	f	f
111	1	4	6	1	0	0	\N	\N	\N	\N	f	f
112	1	4	7	1	0	0	\N	\N	\N	\N	f	f
113	1	4	8	1	0	0	\N	\N	\N	\N	f	f
114	1	5	3	10	0	0	\N	\N	\N	\N	f	f
115	1	5	4	10	0	0	\N	\N	\N	\N	f	f
116	1	5	5	11	0	0	\N	\N	\N	\N	f	f
117	1	5	6	11	0	0	\N	\N	\N	\N	f	f
118	1	5	7	11	0	0	\N	\N	\N	\N	f	f
119	1	5	8	11	0	0	\N	\N	\N	\N	f	f
120	1	5	9	11	0	0	\N	\N	\N	\N	f	f
121	1	5	10	12	0	0	\N	\N	\N	\N	f	f
122	1	6	3	10	0	0	\N	\N	\N	\N	f	f
123	1	6	4	10	0	0	\N	\N	\N	\N	f	f
124	1	6	5	11	0	0	\N	\N	\N	\N	f	f
125	1	6	6	11	0	0	\N	\N	\N	\N	f	f
126	1	6	7	11	0	0	\N	\N	\N	\N	f	f
127	1	6	8	11	0	0	\N	\N	\N	\N	f	f
128	1	6	9	11	0	0	\N	\N	\N	\N	f	f
129	1	6	10	12	0	0	\N	\N	\N	\N	f	f
130	1	7	3	10	0	0	\N	\N	\N	\N	f	f
131	1	7	4	10	0	0	\N	\N	\N	\N	f	f
132	1	7	5	11	0	0	\N	\N	\N	\N	f	f
133	1	7	6	11	0	0	\N	\N	\N	\N	f	f
134	1	7	7	11	0	0	\N	\N	\N	\N	f	f
135	1	7	8	11	0	0	\N	\N	\N	\N	f	f
136	1	7	9	11	0	0	\N	\N	\N	\N	f	f
137	1	7	10	12	0	0	\N	\N	\N	\N	f	f
138	1	8	3	10	0	0	\N	\N	\N	\N	f	f
139	1	8	4	10	0	0	\N	\N	\N	\N	f	f
140	1	8	5	11	0	0	\N	\N	\N	\N	f	f
141	1	8	6	11	0	0	\N	\N	\N	\N	f	f
142	1	8	7	11	0	0	\N	\N	\N	\N	f	f
143	1	8	8	11	0	0	\N	\N	\N	\N	f	f
144	1	8	9	11	0	0	\N	\N	\N	\N	f	f
145	1	8	10	12	0	0	\N	\N	\N	\N	f	f
146	1	9	1	10	0	0	\N	\N	\N	\N	f	f
147	1	9	2	10	0	0	\N	\N	\N	\N	f	f
148	1	9	3	10	0	0	\N	\N	\N	\N	f	f
149	1	9	4	10	0	0	\N	\N	\N	\N	f	f
150	1	9	5	11	0	0	\N	\N	\N	\N	f	f
151	1	9	6	11	0	0	\N	\N	\N	\N	f	f
152	1	9	7	11	0	0	\N	\N	\N	\N	f	f
153	1	9	8	11	0	0	\N	\N	\N	\N	f	f
154	1	9	9	11	0	0	\N	\N	\N	\N	f	f
155	1	9	10	12	0	0	\N	\N	\N	\N	f	f
156	1	10	1	20	0	0	\N	\N	\N	\N	f	f
157	1	10	2	20	0	0	\N	\N	\N	\N	f	f
158	1	10	3	20	0	0	\N	\N	\N	\N	f	f
159	1	10	6	21	0	0	\N	\N	\N	\N	f	f
160	1	10	7	21	0	0	\N	\N	\N	\N	f	f
161	1	10	8	21	0	0	\N	\N	\N	\N	f	f
162	1	10	9	21	0	0	\N	\N	\N	\N	f	f
163	1	10	10	22	0	0	\N	\N	\N	\N	f	f
164	1	11	1	20	0	0	\N	\N	\N	\N	f	f
165	1	11	2	20	0	0	\N	\N	\N	\N	f	f
166	1	11	3	20	0	0	\N	\N	\N	\N	f	f
167	1	11	6	21	0	0	\N	\N	\N	\N	f	f
168	1	11	7	21	0	0	\N	\N	\N	\N	f	f
169	1	11	8	21	0	0	\N	\N	\N	\N	f	f
170	1	11	9	21	0	0	\N	\N	\N	\N	f	f
171	1	11	10	22	0	0	\N	\N	\N	\N	f	f
172	1	12	1	20	0	0	\N	\N	\N	\N	f	f
173	1	12	2	20	0	0	\N	\N	\N	\N	f	f
174	1	12	3	20	0	0	\N	\N	\N	\N	f	f
175	1	12	6	21	0	0	\N	\N	\N	\N	f	f
176	1	12	7	21	0	0	\N	\N	\N	\N	f	f
177	1	12	8	21	0	0	\N	\N	\N	\N	f	f
178	1	12	9	21	0	0	\N	\N	\N	\N	f	f
179	1	12	10	22	0	0	\N	\N	\N	\N	f	f
180	1	13	2	20	0	0	\N	\N	\N	\N	f	f
181	1	13	3	20	0	0	\N	\N	\N	\N	f	f
182	1	13	4	20	0	0	\N	\N	\N	\N	f	f
183	1	13	7	21	0	0	\N	\N	\N	\N	f	f
184	1	13	8	21	0	0	\N	\N	\N	\N	f	f
185	1	13	9	21	0	0	\N	\N	\N	\N	f	f
186	1	13	10	22	0	0	\N	\N	\N	\N	f	f
187	1	14	2	20	0	0	\N	\N	\N	\N	f	f
188	1	14	3	20	0	0	\N	\N	\N	\N	f	f
189	1	14	4	20	0	0	\N	\N	\N	\N	f	f
190	1	14	7	21	0	0	\N	\N	\N	\N	f	f
191	1	14	8	21	0	0	\N	\N	\N	\N	f	f
192	1	14	9	21	0	0	\N	\N	\N	\N	f	f
193	1	14	10	22	0	0	\N	\N	\N	\N	f	f
194	1	15	2	30	0	0	\N	\N	\N	\N	f	f
195	1	15	3	30	0	0	\N	\N	\N	\N	f	f
196	1	15	4	30	0	0	\N	\N	\N	\N	f	f
197	1	15	7	31	0	0	\N	\N	\N	\N	f	f
198	1	15	8	31	0	0	\N	\N	\N	\N	f	f
199	1	15	9	31	0	0	\N	\N	\N	\N	f	f
200	1	15	10	32	0	0	\N	\N	\N	\N	f	f
201	1	16	1	30	0	0	\N	\N	\N	\N	f	f
202	1	16	2	30	0	0	\N	\N	\N	\N	f	f
203	1	16	3	30	0	0	\N	\N	\N	\N	f	f
204	1	16	4	30	0	0	\N	\N	\N	\N	f	f
205	1	16	5	31	0	0	\N	\N	\N	\N	f	f
206	1	16	7	31	0	0	\N	\N	\N	\N	f	f
207	1	16	8	31	0	0	\N	\N	\N	\N	f	f
208	1	16	9	31	0	0	\N	\N	\N	\N	f	f
209	1	16	10	32	0	0	\N	\N	\N	\N	f	f
210	1	17	1	30	0	0	\N	\N	\N	\N	f	f
211	1	17	2	30	0	0	\N	\N	\N	\N	f	f
212	1	17	3	30	0	0	\N	\N	\N	\N	f	f
213	1	17	4	30	0	0	\N	\N	\N	\N	f	f
214	1	17	5	31	0	0	\N	\N	\N	\N	f	f
215	1	17	6	31	0	0	\N	\N	\N	\N	f	f
216	1	18	3	30	0	0	\N	\N	\N	\N	f	f
217	1	18	4	30	0	0	\N	\N	\N	\N	f	f
218	1	18	5	31	0	0	\N	\N	\N	\N	f	f
219	1	18	6	31	0	0	\N	\N	\N	\N	f	f
220	1	19	3	30	0	0	\N	\N	\N	\N	f	f
221	1	19	4	30	0	0	\N	\N	\N	\N	f	f
222	1	19	5	31	0	0	\N	\N	\N	\N	f	f
223	1	19	6	31	0	0	\N	\N	\N	\N	f	f
224	1	20	3	40	0	0	\N	\N	\N	\N	f	f
225	1	20	4	40	0	0	\N	\N	\N	\N	f	f
226	1	20	5	41	0	0	\N	\N	\N	\N	f	f
227	1	20	6	41	0	0	\N	\N	\N	\N	f	f
228	1	20	7	41	0	0	\N	\N	\N	\N	f	f
229	1	20	8	41	0	0	\N	\N	\N	\N	f	f
230	1	21	3	40	0	0	\N	\N	\N	\N	f	f
231	1	21	4	40	0	0	\N	\N	\N	\N	f	f
232	1	21	5	41	0	0	\N	\N	\N	\N	f	f
233	1	21	6	41	0	0	\N	\N	\N	\N	f	f
234	1	21	7	41	0	0	\N	\N	\N	\N	f	f
235	1	21	8	41	0	0	\N	\N	\N	\N	f	f
236	1	22	3	40	0	0	\N	\N	\N	\N	f	f
237	1	22	4	40	0	0	\N	\N	\N	\N	f	f
238	1	22	5	41	0	0	\N	\N	\N	\N	f	f
239	1	22	6	41	0	0	\N	\N	\N	\N	f	f
240	1	22	7	41	0	0	\N	\N	\N	\N	f	f
241	1	22	8	41	0	0	\N	\N	\N	\N	f	f
242	1	23	3	40	0	0	\N	\N	\N	\N	f	f
243	1	23	4	40	0	0	\N	\N	\N	\N	f	f
244	1	23	5	41	0	0	\N	\N	\N	\N	f	f
245	1	23	6	41	0	0	\N	\N	\N	\N	f	f
246	1	24	4	40	0	0	\N	\N	\N	\N	f	f
247	1	24	5	41	0	0	\N	\N	\N	\N	f	f
248	1	24	6	41	0	0	\N	\N	\N	\N	f	f
249	1	25	4	50	0	0	\N	\N	\N	\N	f	f
250	1	25	5	51	0	0	\N	\N	\N	\N	f	f
251	2	1	1	0	4	4	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	f	f
252	2	1	2	0	4	4	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	t	f
254	2	2	1	0	4	4	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	f	f
255	2	2	2	0	4	4	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	t	f
256	2	3	1	0	4	4	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	t	f
257	2	3	2	0	4	4	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	f	f
258	2	4	1	0	4	4	Haupt & Sons Farms	Monterey	Horton #4	NSENFJTS1	t	f
259	2	4	2	0	4	4	Haupt & Sons Farms	Monterey	Horton #4	NSENFJTS1	t	f
260	2	5	1	10	4	4	Haupt & Sons Farms	Monterey	Horton #4	NSENFJTS1	t	f
261	2	5	2	10	4	4	Haupt & Sons Farms	Monterey	Horton #4	NSENFJTS1	f	f
262	2	6	1	10	4	4	Bellach, Jay	Monterey	319	NSENFJTS1	t	f
263	2	6	2	10	4	4	Bellach, Jay	Monterey	319	NSENFJTS1	t	f
264	2	7	1	10	4	4	Bellach, Jay	Monterey	319	NSENFJTS1	f	f
265	2	7	2	10	4	4	Bellach, Jay	Monterey	319	NSENFJTS1	t	f
266	2	8	1	10	4	4	Bellach, Jay	Monterey	319	NSENFJTS1	t	f
267	2	8	2	10	4	4	Bellach, Jay	Monterey	319	NSENFJTS1	f	f
\.


COPY "USER" (id, username, password, first_name, last_name, role, language, logged_in, is_deleted) FROM stdin;
1	sbalasa	password	Sravya	Balasa	admin	en	f	f
2	nmtaylor	password	Nick	Taylor	escort	en	f	f
3	sccontre	password	Simonne	Contreras	scaler	sp	f	f
4	nkapa	password	Nandini	Kapa	admin	en	f	f
5	enguyen	password	Eric	Nguyen	escort	sp	f	f
6	tmeng	password	Tiffany	Meng	scaler	en	f	f
7	scollyer	password	Savannah	Collyer	admin	en	f	f
8	m2lewis	password	Mckenna	Lewis	escort	sp	f	f
9	s3yao	password	Shaeli	Yao	scaler	en	f	f
10	n2bhaska	password	Niha	Bhaskar	admin	en	f	f
\.


COPY "LOAD_INFO" (id, grower, almond_type, field, handler, inshell, initial_weight, final_weight, total_weight, date_entered, license_plate, huller_ticket, is_dropped_off, is_deleted, assigned_to, cell) FROM stdin;
1	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	f	6000	1000	5000	2020-05-14	84LYDPJC	9FURI7N2	t	f	\N	1
2	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	f	4000	1000	3000	2020-05-14	NEHDR3OW	AU8X39PH	t	f	\N	1
3	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	f	4000	2000	2000	2020-05-14	YNMZMZRM	4M50TNSH	t	f	\N	1
4	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	f	4000	2000	2000	2020-05-14	7GQWBQZR	ECK4PQN5	t	f	\N	1
5	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	t	4000	2000	2000	2020-05-14	SX8I43EU	4FBS7UYN	t	f	\N	2
6	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	t	6000	2000	4000	2020-05-14	5Q4ST3HK	VILEZCLD	t	f	\N	2
7	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	t	6000	2000	4000	2020-05-14	0KQ5XWTF	WYS14LS3	t	f	\N	2
8	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	t	5000	2000	3000	2020-05-14	QRZTP7H6	EMK34GWG	t	f	\N	2
9	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	t	6000	2000	4000	2020-05-14	4G04G7VJ	DHHLT0DB	t	f	\N	3
10	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	t	5000	1000	4000	2020-05-14	KFGBBFF8	LVR0V2K2	t	f	\N	3
11	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	f	5000	1000	4000	2020-05-14	HAGZ79YJ	602FP0NY	t	f	\N	4
12	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	f	5000	1000	4000	2020-05-14	ADVE8NQZ	IW6H2WSG	t	f	\N	4
13	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	f	5000	1000	4000	2020-05-14	BPYLWHD2	5JUFK7HY	t	f	\N	4
14	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	f	5000	2000	3000	2020-05-14	VMXV4TOG	9FKLNE1H	t	f	\N	4
15	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	t	5000	2000	3000	2020-05-14	GSTBFFH0	QLEJS7LO	t	f	\N	5
16	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	t	5000	1000	4000	2020-05-14	WDINO7XY	KGGILOVN	t	f	\N	5
17	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	t	5000	1000	4000	2020-05-14	D54H2I6I	BB4MDMUF	t	f	\N	5
18	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	t	5000	1000	4000	2020-05-14	2O11HOJ2	ZZHU516O	t	f	\N	5
19	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	t	5000	1000	4000	2020-05-14	39Q9WBHC	I29DCUTS	t	f	\N	6
20	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	t	5000	2000	3000	2020-05-14	KBSY4KRT	CR50EIL3	t	f	\N	6
21	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	t	5000	2000	3000	2020-05-14	G9SDBDHN	F762I22F	t	f	\N	6
22	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	t	5000	2000	3000	2020-05-14	DP7SK1SL	BQL9ZW7F	t	f	\N	6
23	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	f	5000	2000	3000	2020-05-14	JOQ4QOCA	V3JQTNYJ	t	f	\N	7
24	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	f	5000	2000	3000	2020-05-14	FZ1V3LCU	4W975WRA	t	f	\N	7
25	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	f	5000	2000	3000	2020-05-14	YVB14MWC	SHFZLLKJ	t	f	\N	7
26	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	f	5000	2000	3000	2020-05-14	YVRDFE4A	1RYIKVUQ	t	f	\N	7
27	Haupt & Sons  Farms	Monterey	Horton #4	NSENFJTS1	t	6000	2000	4000	2020-05-14	FK575KIF	AGAL96VB	t	f	\N	8
28	Haupt & Sons  Farms	Monterey	Horton #4	NSENFJTS1	t	6000	2000	4000	2020-05-14	Z1HLF6SU	W2OJFEEE	t	f	\N	8
29	Haupt & Sons  Farms	Monterey	Horton #4	NSENFJTS1	t	6000	2000	4000	2020-05-14	9CMQCSKS	BFZ9SXOF	t	f	\N	8
30	Haupt & Sons  Farms	Monterey	Horton #4	NSENFJTS1	t	6000	2000	4000	2020-05-14	U4KJD9IU	DNGCSXHJ	t	f	\N	8
31	Haupt & Sons  Farms	Monterey	Horton #4	NSENFJTS1	t	6000	2000	4000	2020-05-14	OFV4P35S	YQKRAFJM	t	f	\N	9
32	Haupt & Sons  Farms	Monterey	Horton #4	NSENFJTS1	t	6000	2000	4000	2020-05-14	1HZJQLG4	MGE2H3TW	t	f	\N	9
33	Haupt & Sons  Farms	Monterey	Horton #4	NSENFJTS1	t	6000	2000	4000	2020-05-14	U6V1QYQD	HH08I539	t	f	\N	9
34	Haupt & Sons  Farms	Monterey	Horton #4	NSENFJTS1	t	6000	1000	5000	2020-05-14	2ABWTFUR	BUF9JMGF	t	f	\N	9
35	Haupt & Sons  Farms	Monterey	Horton #4	NSENFJTS1	t	6000	1000	5000	2020-05-14	VOVLUDHG	5D0YC9F1	t	f	\N	10
36	Haupt & Sons  Farms	Monterey	Horton #4	NSENFJTS1	t	4000	1000	3000	2020-05-14	WXF66MGA	A9L42IIU	t	f	\N	10
37	Haupt & Sons  Farms	Monterey	Horton #4	NSENFJTS1	t	6000	1000	5000	2020-05-15	QHCMU5F3	DYI64DMG	t	f	\N	10
38	Haupt & Sons  Farms	Monterey	Horton #4	NSENFJTS1	t	6000	2000	4000	2020-05-15	G9PI0S4Z	KJEFJEU7	t	f	\N	10
39	Haupt & Sons  Farms	Monterey	Horton #4	NSENFJTS1	f	6000	2000	4000	2020-05-15	MN59TP6T	SMU3D33G	t	f	\N	11
40	Haupt & Sons  Farms	Monterey	Horton #4	NSENFJTS1	f	6000	2000	4000	2020-05-15	6ME0ZCHS	3CML1BGS	t	f	\N	11
41	Haupt & Sons  Farms	Monterey	Horton #4	NSENFJTS1	f	6000	2000	4000	2020-05-15	DSDNKL98	GKK8GKEY	t	f	\N	11
42	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	t	6000	2000	4000	2020-05-15	N94KEVBX	KL6E42BZ	t	f	\N	12
43	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	t	6000	2000	4000	2020-05-15	WWVXYUHJ	8J8SX5VJ	t	f	\N	12
44	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	t	6000	2000	4000	2020-05-15	2XR9VLGZ	Z79NJVBC	t	f	\N	12
45	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	t	6000	2000	4000	2020-05-15	6JAJ91PA	A0GN7TQC	t	f	\N	12
46	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	t	5000	2000	3000	2020-05-15	EK3FIYE5	WIUHS43N	t	f	\N	13
47	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	t	5000	2000	3000	2020-05-15	GCQWUIFE	99SVQI5Q	t	f	\N	13
48	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	t	5000	2000	3000	2020-05-15	GECTTP7C	BNSBE5NO	t	f	\N	13
49	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	t	5000	2000	3000	2020-05-15	BKTM3450	JCEE8JK8	t	f	\N	13
50	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	f	5000	1000	4000	2020-05-15	B7VXOUAD	BGOI6V4D	t	f	\N	14
51	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	f	5000	1000	4000	2020-05-15	BPFMMZB4	LB2JPT1L	t	f	\N	14
52	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	f	5000	1000	4000	2020-05-15	THN4U2GP	50LNTDY1	t	f	\N	14
53	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	f	5000	1000	4000	2020-05-15	HHHSMVVW	YPTYFB81	t	f	\N	14
54	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	t	6000	1000	5000	2020-05-15	XY3QBN8X	XT5B422A	t	f	\N	15
55	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	t	6000	1000	5000	2020-05-15	12K7N1X9	XABOG84M	t	f	\N	15
56	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	t	6000	2000	4000	2020-05-15	AZZ9YQQQ	4G2RYXPG	t	f	\N	15
57	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	t	6000	2000	4000	2020-05-15	S3OBREG7	MW0OVPFO	t	f	\N	15
58	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	t	6000	2000	4000	2020-05-15	JQ118B55	JRZIBIPD	t	f	\N	16
59	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	t	6000	2000	4000	2020-05-15	F1KBCMS2	ESYJNJEJ	t	f	\N	16
60	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	t	6000	2000	4000	2020-05-15	8OS4O3SG	IBGVINJN	t	f	\N	16
61	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	t	4000	2000	2000	2020-05-15	V9XUMK0H	BELPQ8A5	t	f	\N	16
62	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	f	4000	2000	2000	2020-05-15	MSG70X1H	YIZUQ8BU	t	f	\N	17
63	Burford Family Farming Co, LP	Ruby	10	NSENFJTS1	t	4000	2000	2000	2020-05-15	771DALHM	GS1JDOKY	t	f	\N	18
64	Burford Family Farming Co, LP	Ruby	10	NSENFJTS1	t	4000	2000	2000	2020-05-15	OUGP8V50	59BWKVMG	t	f	\N	18
65	Burford Family Farming Co, LP	Ruby	10	NSENFJTS1	t	4000	2000	2000	2020-05-15	794FQIRV	3TO9FJL4	t	f	\N	18
66	Burford Family Farming Co, LP	Ruby	10	NSENFJTS1	t	4000	2000	2000	2020-05-15	WO4H67TQ	EADFXEE3	t	f	\N	18
67	Burford Family Farming Co, LP	Ruby	10	NSENFJTS1	t	4000	2000	2000	2020-05-15	6VX3KU37	403M855H	t	f	\N	19
68	Burford Family Farming Co, LP	Ruby	10	NSENFJTS1	t	4000	2000	2000	2020-05-15	MYEWGKUF	NJFR4NTH	t	f	\N	19
69	Burford Family Farming Co, LP	Ruby	10	NSENFJTS1	t	4000	2000	2000	2020-05-15	E6QFT4WP	ETW96BZ5	t	f	\N	19
70	Burford Family Farming Co, LP	Ruby	10	NSENFJTS1	t	4000	2000	2000	2020-05-15	6XBZZKUP	5BYCNR1O	t	f	\N	19
71	Burford Family Farming Co, LP	Ruby	10	NSENFJTS1	t	4000	2000	2000	2020-05-15	N58FO31X	FY3EVCJ8	t	f	\N	20
72	Burford Family Farming Co, LP	Ruby	10	NSENFJTS1	t	4000	2000	2000	2020-05-15	ZV47VNVM	T91GC1B0	t	f	\N	20
73	Burford Family Farming Co, LP	Ruby	10	NSENFJTS1	t	4000	2000	2000	2020-05-15	C9X3V2CL	50F9V8JA	t	f	\N	20
74	Terra Linda Farms	Aldrich	4065- Davis	NSENFJTS1	t	6000	2000	4000	2020-05-15	XBH5DQXY	21D65OVI	t	f	\N	21
75	Terra Linda Farms	Aldrich	4065- Davis	NSENFJTS1	t	6000	2000	4000	2020-05-15	JRN3II7X	350KHRD5	t	f	\N	21
76	Terra Linda Farms	Aldrich	4065- Davis	NSENFJTS1	t	6000	1000	5000	2020-05-15	4692G35L	E8PLOP3A	t	f	\N	21
77	Terra Linda Farms	Aldrich	4065- Davis	NSENFJTS1	t	6000	1000	5000	2020-05-15	HEYB6NXK	K1AUPBLJ	t	f	\N	21
78	Terra Linda Farms	Aldrich	4065- Davis	NSENFJTS1	f	6000	1000	5000	2020-05-15	UZKGWP5F	Q30OQCU5	t	f	\N	22
79	Terra Linda Farms	Aldrich	4065- Davis	NSENFJTS1	f	6000	1000	5000	2020-05-15	NCZSC1XB	GLQSF4ZX	t	f	\N	22
80	Terra Linda Farms	Aldrich	4065- Davis	NSENFJTS1	f	6000	1000	5000	2020-05-15	UU2NIWYY	IGKCHHDB	t	f	\N	22
81	Terra Linda Farms	Aldrich	4065- Davis	NSENFJTS1	f	6000	2000	4000	2020-05-15	PCQ9O6W2	FM4EZN3R	t	f	\N	22
82	Terra Linda Farms	Aldrich	4065- Davis	NSENFJTS1	f	6000	2000	4000	2020-05-15	69QPMBZ2	FXHSV6XG	t	f	\N	23
83	Terra Linda Farms	Aldrich	4065- Davis	NSENFJTS1	f	6000	1000	5000	2020-05-15	G2T4S0UD	GPAIGDWQ	t	f	\N	23
84	Terra Linda Farms	Aldrich	4065- Davis	NSENFJTS1	f	6000	1000	5000	2020-05-15	5RDMCR57	5HUP15LL	t	f	\N	23
85	Terra Linda Farms	Aldrich	4065- Davis	NSENFJTS1	f	4000	1000	3000	2020-05-15	XGSX4Y75	UIJBKOOD	t	f	\N	23
86	Terra Linda Farms	Aldrich	4065- Davis	NSENFJTS1	f	4000	1000	3000	2020-05-15	E0QY8079	5VFQFD2Y	t	f	\N	24
87	Terra Linda Farms	Aldrich	4065- Davis	NSENFJTS1	f	4000	1000	3000	2020-05-15	0K0PL8VI	KH4SS2XB	t	f	\N	24
88	Terra Linda Farms	Aldrich	4065- Davis	NSENFJTS1	f	4000	2000	2000	2020-05-15	MNTOBG6B	G46OF405	t	f	\N	24
89	Terra Linda Farms	Aldrich	4065- Davis	NSENFJTS1	f	4000	2000	2000	2020-05-15	ZZZ6019W	FDVSZ8GR	t	f	\N	24
90	Terra Linda Farms	Aldrich	3011-11-01 00:00:00	NSENFJTS1	t	4000	2000	2000	2020-05-15	S3IZ4ZH0	N5EJCZ6N	t	f	\N	25
91	Terra Linda Farms	Aldrich	3011-11-01 00:00:00	NSENFJTS1	t	4000	2000	2000	2020-05-15	MJCTDGD6	J7Q52J6Q	t	f	\N	25
92	Terra Linda Farms	Aldrich	3011-11-01 00:00:00	NSENFJTS1	t	4000	2000	2000	2020-05-15	5NAEHYQZ	VO9CKFLI	t	f	\N	25
93	Terra Linda Farms	Aldrich	3011-11-01 00:00:00	NSENFJTS1	t	6000	2000	4000	2020-05-15	UAO291UJ	Y331D55G	t	f	\N	25
94	Terra Linda Farms	Aldrich	3011-11-01 00:00:00	NSENFJTS1	f	6000	2000	4000	2020-05-15	FKMHW2JV	9IOQABTU	t	f	\N	26
95	Terra Linda Farms	Aldrich	3011-11-01 00:00:00	NSENFJTS1	f	6000	2000	4000	2020-05-16	CSYPALA4	N12IHO31	t	f	\N	26
96	Terra Linda Farms	Aldrich	3011-11-01 00:00:00	NSENFJTS1	f	6000	1000	5000	2020-05-16	HK8N5RRO	ELNL8TO1	t	f	\N	26
97	Terra Linda Farms	Aldrich	3011-11-01 00:00:00	NSENFJTS1	f	6000	1000	5000	2020-05-16	RQLTA30U	BUD82MT3	t	f	\N	26
98	Terra Linda Farms	Aldrich	3011-11-01 00:00:00	NSENFJTS1	t	6000	1000	5000	2020-05-16	YMVPQNZV	LI1VGAL4	t	f	\N	27
99	Terra Linda Farms	Aldrich	3011-11-01 00:00:00	NSENFJTS1	t	6000	1000	5000	2020-05-16	V6PFIJ44	YTEJ0PY9	t	f	\N	27
100	Rodrigues Family Limited Partnership	Aldrich	Conejo	NSENFJTS1	f	6000	1000	5000	2020-05-16	SN7RRDKZ	CHWNM066	t	f	\N	28
101	Rodrigues Family Limited Partnership	Aldrich	Conejo	NSENFJTS1	f	4000	1000	3000	2020-05-16	B3BUBFAZ	J9H3MH9K	t	f	\N	28
102	Rodrigues Family Limited Partnership	Aldrich	Conejo	NSENFJTS1	f	4000	1000	3000	2020-05-16	V0ORTF2K	G4PXSZ0V	t	f	\N	28
103	DLM Partners	Butte/Padre	Brooks 67-B	NSENFJTS1	t	4000	2000	2000	2020-05-16	VKDGEP2H	K1RM8J5N	t	f	\N	29
104	DLM Partners	Butte/Padre	Brooks 67-B	NSENFJTS1	t	4000	2000	2000	2020-05-16	SQXKCU1M	BSIHX4N1	t	f	\N	29
105	DLM Partners	Butte/Padre	Brooks 67-B	NSENFJTS1	t	4000	2000	2000	2020-05-16	6YQ4U32K	YTGVYNT7	t	f	\N	29
106	DLM Partners	Butte/Padre	Brooks 67-B	NSENFJTS1	t	4000	2000	2000	2020-05-16	U2A6SNSJ	XHCX5VWA	t	f	\N	29
107	DLM Partners	Butte/Padre	Brooks 67-B	NSENFJTS1	t	4000	2000	2000	2020-05-16	2CMN4ZTJ	SWMKMMU6	t	f	\N	30
108	DLM Partners	Butte/Padre	Brooks 67-B	NSENFJTS1	t	4000	1000	3000	2020-05-16	NZN92IKZ	DTQNV81L	t	f	\N	30
109	DLM Partners	Butte/Padre	Brooks 67-B	NSENFJTS1	t	6000	1000	5000	2020-05-16	R1VT6N1P	BW0I3BK0	t	f	\N	30
110	DLM Partners	Butte/Padre	Brooks 67-B	NSENFJTS1	t	6000	1000	5000	2020-05-16	9LFSRXHD	Y0VB2G68	t	f	\N	30
111	DLM Partners	Butte/Padre	Brooks 67-B	NSENFJTS1	t	6000	1000	5000	2020-05-16	07GDZ1UZ	773Y309I	t	f	\N	31
112	DLM Partners	Butte/Padre	Brooks 67-B	NSENFJTS1	t	6000	1000	5000	2020-05-16	SBFWM0B2	9K8KJRY6	t	f	\N	31
113	DLM Partners	Butte/Padre	Brooks 67-B	NSENFJTS1	t	6000	1000	5000	2020-05-16	42OI3JWT	O3OCP1WL	t	f	\N	31
114	DLM Partners	Butte/Padre	Brooks 67-B	NSENFJTS1	t	6000	1000	5000	2020-05-16	XB62WK94	D2SED5XM	t	f	\N	31
115	DLM Partners	Butte/Padre	Brooks 67-B	NSENFJTS1	f	6000	2000	4000	2020-05-16	PIHWF6VE	IWLLL17V	t	f	\N	32
116	Hanumandla Reddy Family Trust	Butte/Padre	14	NSENFJTS1	t	6000	2000	4000	2020-05-16	O0TL9OMT	AZMGA50Y	t	f	\N	33
117	Hanumandla Reddy Family Trust	Butte/Padre	14	NSENFJTS1	t	6000	2000	4000	2020-05-16	UU3LH8SC	Q2120JEL	t	f	\N	33
118	Hanumandla Reddy Family Trust	Butte/Padre	14	NSENFJTS1	t	6000	2000	4000	2020-05-16	6SH013LU	J2XDY2I7	t	f	\N	33
119	Hanumandla Reddy Family Trust	Butte/Padre	14	NSENFJTS1	t	6000	2000	4000	2020-05-16	ZR7DEWZ8	ZUQGBQ9F	t	f	\N	33
120	Hanumandla Reddy Family Trust	Butte/Padre	14	NSENFJTS1	t	6000	2000	4000	2020-05-16	4C0V9O4U	22FA003L	t	f	\N	34
121	Hanumandla Reddy Family Trust	Butte/Padre	14	NSENFJTS1	t	6000	2000	4000	2020-05-16	G9QUXJVF	BX51SROE	t	f	\N	34
122	Motte Ranches Inc.	Monterey	319	NSENFJTS1	f	6000	2000	4000	2020-05-16	O3T6OEBD	7B82DT88	t	f	\N	35
123	Motte Ranches Inc.	Monterey	319	NSENFJTS1	f	6000	2000	4000	2020-05-16	IQRFA8RQ	5WBFD4DD	t	f	\N	35
124	Motte Ranches Inc.	Monterey	319	NSENFJTS1	f	6000	2000	4000	2020-05-16	4ICHI661	GG2FLCTZ	t	f	\N	35
125	Motte Ranches Inc.	Monterey	319	NSENFJTS1	f	6000	2000	4000	2020-05-16	OYUTRYTI	T1IU20BE	t	f	\N	35
126	Motte Ranches Inc.	Monterey	319	NSENFJTS1	t	4000	2000	2000	2020-05-16	ZO1RHAPD	A8DHHLO8	t	f	\N	36
127	Motte Ranches Inc.	Monterey	319	NSENFJTS1	t	4000	1000	3000	2020-05-16	45XTM3IB	IBG1AAQY	t	f	\N	36
128	Motte Ranches Inc.	Monterey	319	NSENFJTS1	t	4000	1000	3000	2020-05-16	ZDSYFE7A	825XHL86	t	f	\N	36
129	Motte Ranches Inc.	Monterey	319	NSENFJTS1	t	4000	1000	3000	2020-05-16	KRPQHNLT	H24XIF1A	t	f	\N	36
130	Motte Ranches Inc.	Monterey	319	NSENFJTS1	f	4000	1000	3000	2020-05-16	6E1KSY7I	QUIBRB02	t	f	\N	37
131	Motte Ranches Inc.	Monterey	319	NSENFJTS1	f	6000	2000	4000	2020-05-16	JYLA76SS	XAKN2J2Z	t	f	\N	37
132	Motte Ranches Inc.	Monterey	319	NSENFJTS1	f	6000	2000	4000	2020-05-16	39GF7JDZ	FAXOXG6I	t	f	\N	37
133	Motte Ranches Inc.	Monterey	319	NSENFJTS1	f	6000	2000	4000	2020-05-16	XIEKJX4O	JN3BYEBG	t	f	\N	37
134	Motte Ranches Inc.	Monterey	319	NSENFJTS1	t	6000	1000	5000	2020-05-17	CXF4LCMV	E9VRYVOW	t	f	\N	38
135	Motte Ranches Inc.	Monterey	319	NSENFJTS1	t	4000	1000	3000	2020-05-17	MGEIG946	4D7TH5GF	t	f	\N	38
136	Motte Ranches Inc.	Monterey	319	NSENFJTS1	t	4000	2000	2000	2020-05-17	H6RBTFB7	A7P2X198	t	f	\N	38
137	Motte Ranches Inc.	Monterey	319	NSENFJTS1	t	4000	2000	2000	2020-05-17	00ARKTZM	B1YU69YE	t	f	\N	38
138	Motte Ranches Inc.	Monterey	319	NSENFJTS1	f	4000	2000	2000	2020-05-17	AEAKXYTQ	W2CGAF1C	t	f	\N	39
139	Motte Ranches Inc.	Monterey	319	NSENFJTS1	f	6000	2000	4000	2020-05-17	NM224ARA	3ZVH665G	t	f	\N	39
140	Motte Ranches Inc.	Monterey	319	NSENFJTS1	f	6000	2000	4000	2020-05-17	8BJM598U	D859KT77	t	f	\N	39
141	Samuelson, Ron	Wood Colony	westlawn # 2	NSENFJTS1	f	5000	2000	3000	2020-05-17	FVQBYSUY	VIX3EQJ8	t	f	\N	40
142	Samuelson, Ron	Wood Colony	westlawn # 2	NSENFJTS1	f	6000	2000	4000	2020-05-17	QBS9M1TJ	US2M71KY	t	f	\N	40
143	Samuelson, Ron	Wood Colony	westlawn # 2	NSENFJTS1	f	5000	1000	4000	2020-05-17	0FI773JC	SHVQFPZO	t	f	\N	40
144	Samuelson, Ron	Wood Colony	westlawn # 2	NSENFJTS1	f	5000	1000	4000	2020-05-17	OGH1R7W4	ZCBE8ZFH	t	f	\N	40
145	Samuelson, Ron	Wood Colony	westlawn # 3	NSENFJTS1	f	5000	1000	4000	2020-05-17	R2N8HTZR	IKOC5Y4B	t	f	\N	41
146	Samuelson, Ron	Wood Colony	westlawn # 3	NSENFJTS1	f	5000	1000	4000	2020-05-17	38BSTPAI	8E09JXBI	t	f	\N	41
147	Samuelson, Ron	Wood Colony	westlawn # 3	NSENFJTS1	f	5000	2000	3000	2020-05-17	ILIGH42Q	1A4BDUWY	t	f	\N	41
148	Samuelson, Ron	Wood Colony	westlawn # 3	NSENFJTS1	f	5000	2000	3000	2020-05-17	GY8J2J6W	ZC3ZGXQP	t	f	\N	41
149	Samuelson, Ron	Wood Colony	westlawn # 4	NSENFJTS1	f	5000	1000	4000	2020-05-17	N5Y7ANPC	ZNIQTSTQ	t	f	\N	42
150	Samuelson, Ron	Wood Colony	westlawn # 4	NSENFJTS1	f	5000	1000	4000	2020-05-17	Z8RRXAMM	8W49TX36	t	f	\N	42
151	Samuelson, Ron	Wood Colony	westlawn # 4	NSENFJTS1	f	5000	1000	4000	2020-05-17	5OUB6ITT	SUZT6JJJ	t	f	\N	42
152	Samuelson, Ron	Wood Colony	westlawn # 4	NSENFJTS1	f	5000	1000	4000	2020-05-17	DQI761W7	A9S9PR7W	t	f	\N	42
153	Samuelson, Ron	Wood Colony	westlawn # 5	NSENFJTS1	f	5000	2000	3000	2020-05-17	AFLS7P1G	BUBG589Y	t	f	\N	43
154	Samuelson, Ron	Wood Colony	westlawn # 5	NSENFJTS1	f	5000	2000	3000	2020-05-17	1DO4ZHHH	OIZYTIO4	t	f	\N	43
155	Samuelson, Ron	Wood Colony	westlawn # 5	NSENFJTS1	f	5000	2000	3000	2020-05-17	Y6IIC8DU	KQUVEF74	t	f	\N	43
156	Samuelson, Ron	Wood Colony	westlawn # 5	NSENFJTS1	f	5000	2000	3000	2020-05-17	6ODXS9QE	71UBM66S	t	f	\N	43
157	Samuelson, Ron	Wood Colony	westlawn # 6	NSENFJTS1	t	5000	2000	3000	2020-05-17	3LNF7S6B	F6YXQ2SY	t	f	\N	44
158	Samuelson, Ron	Wood Colony	westlawn # 6	NSENFJTS1	t	5000	2000	3000	2020-05-17	EP0FN4F0	4RMGKJJ6	t	f	\N	44
159	Samuelson, Ron	Wood Colony	westlawn # 6	NSENFJTS1	t	5000	2000	3000	2020-05-17	H1BN4ELF	8YEXXNAS	t	f	\N	44
160	Samuelson, Ron	Wood Colony	westlawn # 6	NSENFJTS1	t	6000	2000	4000	2020-05-17	XZA70KLZ	QBRQ7CDG	t	f	\N	44
161	Samuelson, Ron	Wood Colony	westlawn # 7	NSENFJTS1	t	6000	2000	4000	2020-05-17	RZ5WVVGR	PKHZ7M7Z	t	f	\N	45
162	Samuelson, Ron	Wood Colony	westlawn # 7	NSENFJTS1	t	6000	2000	4000	2020-05-17	CYZICO0G	KIMEZCLS	t	f	\N	45
163	Harris, Greg or Denell	Wood Colony	Hanson Ranch	NSENFJTS1	f	6000	2000	4000	2020-05-17	741B640F	1QVRJI8U	t	f	\N	46
164	Harris, Greg or Denell	Wood Colony	Hanson Ranch	NSENFJTS1	f	6000	2000	4000	2020-05-17	IGHZ677E	C8I6I8QJ	t	f	\N	46
165	Harris, Greg or Denell	Wood Colony	Hanson Ranch	NSENFJTS1	f	6000	2000	4000	2020-05-17	40GW6SWN	B0WN5TW0	t	f	\N	46
166	Harris, Greg or Denell	Wood Colony	Hanson Ranch	NSENFJTS1	f	6000	2000	4000	2020-05-17	E7872LQZ	4XNFV2M9	t	f	\N	46
167	Harris, Greg or Denell	Wood Colony	Hanson Ranch	NSENFJTS1	f	6000	1000	5000	2020-05-17	ZSCIX444	MTE9WBLX	t	f	\N	47
168	Harris, Greg or Denell	Wood Colony	Hanson Ranch	NSENFJTS1	f	6000	1000	5000	2020-05-17	37MCIG36	70KBRQ9E	t	f	\N	47
169	Harris, Greg or Denell	Wood Colony	Hanson Ranch	NSENFJTS1	f	4000	1000	3000	2020-05-17	5TMDSFWX	H78VATVP	t	f	\N	47
170	Harris, Greg or Denell	Wood Colony	Hanson Ranch	NSENFJTS1	f	6000	1000	5000	2020-05-17	YPQNU071	J2P97K2C	t	f	\N	47
171	Harris, Greg or Denell	Wood Colony	Hanson Ranch	NSENFJTS1	t	6000	2000	4000	2020-05-17	IXUOIJJ2	P5IH1Z6T	t	f	\N	48
172	Harris, Greg or Denell	Wood Colony	Hanson Ranch	NSENFJTS1	t	6000	2000	4000	2020-05-17	RCBG0FQJ	FXTAS9DY	t	f	\N	48
173	Harris, Greg or Denell	Wood Colony	Hanson Ranch	NSENFJTS1	t	6000	2000	4000	2020-05-17	E82HX4MC	XOVW7WT3	t	f	\N	48
174	Harris, Greg or Denell	Wood Colony	Hanson Ranch	NSENFJTS1	t	6000	2000	4000	2020-05-17	UZADXYYE	066JS4MS	t	f	\N	48
175	Harris, Greg or Denell	Wood Colony	Hanson Ranch	NSENFJTS1	t	6000	2000	4000	2020-05-17	M21NTLDT	BOZJMLEJ	t	f	\N	49
176	DeFreitas Farms, Inc.	Wood Colony	SP 60	NSENFJTS1	t	6000	2000	4000	2020-05-17	6ERRENFZ	YOE6ZO3U	t	f	\N	50
177	DeFreitas Farms, Inc.	Wood Colony	SP 60	NSENFJTS1	t	6000	2000	4000	2020-05-17	DLOD0028	1LHMJO3I	t	f	\N	50
178	DeFreitas Farms, Inc.	Wood Colony	SP 60	NSENFJTS1	t	6000	2000	4000	2020-05-17	B8IUV6K0	V3CJP96E	t	f	\N	50
179	DeFreitas Farms, Inc.	Wood Colony	SP 60	NSENFJTS1	t	5000	2000	3000	2020-05-17	WCET47LK	15KC3E5M	t	f	\N	50
180	DeFreitas Farms, Inc.	Wood Colony	SP 61	NSENFJTS1	f	5000	2000	3000	2020-05-17	6TWYI41E	ZA4BSVL8	t	f	\N	51
181	DeFreitas Farms, Inc.	Wood Colony	SP 61	NSENFJTS1	f	5000	2000	3000	2020-05-17	5UGB313N	73Q2LY0R	t	f	\N	51
182	DeFreitas Farms, Inc.	Wood Colony	SP 61	NSENFJTS1	f	5000	2000	3000	2020-05-17	V3B7LHJ4	Q6Z8TT6R	t	f	\N	51
183	DeFreitas Farms, Inc.	Wood Colony	SP 61	NSENFJTS1	f	5000	1000	4000	2020-05-17	Q8NA99QN	4A5YISTX	t	f	\N	51
184	DeFreitas Farms, Inc.	Wood Colony	SP 62	NSENFJTS1	f	5000	1000	4000	2020-05-17	OICNTXMV	UHDAP2NY	t	f	\N	52
185	DeFreitas Farms, Inc.	Wood Colony	SP 62	NSENFJTS1	f	5000	1000	4000	2020-05-17	D0FQRLH2	EQDOLVA7	t	f	\N	52
186	DeFreitas Farms, Inc.	Wood Colony	SP 62	NSENFJTS1	f	5000	1000	4000	2020-05-17	6D2SH5R9	ZNXGK1BX	t	f	\N	52
187	DeFreitas Farms, Inc.	Wood Colony	SP 62	NSENFJTS1	f	6000	1000	5000	2020-05-17	NJ0VCXJV	UK3SXTB7	t	f	\N	52
188	DeFreitas Farms, Inc.	Wood Colony	SP 63	NSENFJTS1	t	6000	1000	5000	2020-05-17	67QZ09HZ	ZR1YW8DZ	t	f	\N	53
189	DeFreitas Farms, Inc.	Wood Colony	SP 63	NSENFJTS1	t	6000	2000	4000	2020-05-17	POUIYKMU	QADMO4HU	t	f	\N	53
190	DeFreitas Farms, Inc.	Wood Colony	SP 63	NSENFJTS1	t	6000	2000	4000	2020-05-17	VA88TI3U	8PV8N8CX	t	f	\N	53
191	DeFreitas Farms, Inc.	Wood Colony	SP 63	NSENFJTS1	t	6000	2000	4000	2020-05-17	H27CPEM9	9MZ5ZZ19	t	f	\N	53
192	DeFreitas Farms, Inc.	Wood Colony	SP 64	NSENFJTS1	f	6000	2000	4000	2020-05-17	G8GYWE1Q	LJ3H8TJ6	t	f	\N	54
193	DeFreitas Farms, Inc.	Wood Colony	SP 64	NSENFJTS1	f	6000	2000	4000	2020-05-17	7ZHVWCLD	DVKLGKK5	t	f	\N	54
194	DeFreitas Farms, Inc.	Wood Colony	SP 64	NSENFJTS1	f	4000	2000	2000	2020-05-17	0CA4OFE0	YOGLNXYB	t	f	\N	54
195	DeFreitas Farms, Inc.	Wood Colony	SP 64	NSENFJTS1	f	4000	2000	2000	2020-05-17	ZP2B8IU4	VKR538KK	t	f	\N	54
196	DeFreitas Farms, Inc.	Wood Colony	SP 65	NSENFJTS1	f	4000	2000	2000	2020-05-17	E9LH4PXP	TC6EZUCX	t	f	\N	55
197	DeFreitas Farms, Inc.	Wood Colony	SP 65	NSENFJTS1	f	4000	2000	2000	2020-05-17	NDY7ZUSC	M3XGH0L2	t	f	\N	55
198	DeFreitas Farms, Inc.	Wood Colony	SP 65	NSENFJTS1	f	4000	2000	2000	2020-05-17	I8WHI9BF	16ATPMZO	t	f	\N	55
199	DeFreitas Farms, Inc.	Wood Colony	SP 65	NSENFJTS1	f	4000	2000	2000	2020-05-17	R2N1L450	C6U11X90	t	f	\N	55
200	DeFreitas Farms, Inc.	Wood Colony	SP 66	NSENFJTS1	t	4000	2000	2000	2020-05-17	4TQV7V0U	ZFDID429	t	f	\N	56
201	DeFreitas Farms, Inc.	Wood Colony	SP 66	NSENFJTS1	t	4000	2000	2000	2020-05-17	A3B74PZ8	AMDMJWRD	t	f	\N	56
202	DeFreitas Farms, Inc.	Wood Colony	SP 66	NSENFJTS1	t	4000	2000	2000	2020-05-17	2M40T2TY	GXJZ0OLM	t	f	\N	56
203	DeFreitas Farms, Inc.	Wood Colony	SP 66	NSENFJTS1	t	4000	2000	2000	2020-05-17	3Z88ZR8K	CI1VKWR1	t	f	\N	56
204	DeFreitas Farms, Inc.	Wood Colony	SP 67	NSENFJTS1	t	4000	2000	2000	2020-05-17	I130XLBU	CQ39PRKY	t	f	\N	57
205	DeFreitas Farms, Inc.	Wood Colony	SP 67	NSENFJTS1	t	4000	2000	2000	2020-05-17	64PJEKKJ	GJT2BY3P	t	f	\N	57
206	DeFreitas Farms, Inc.	Wood Colony	SP 67	NSENFJTS1	t	4000	2000	2000	2020-05-17	P2JD9K92	Q0KZFGLB	t	f	\N	57
207	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	6000	2000	4000	2020-05-17	Q6DCE1PV	KXFKU7DR	t	f	\N	58
208	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	6000	2000	4000	2020-05-17	5HCR0UH9	FVMO3Z22	t	f	\N	58
209	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	6000	1000	5000	2020-05-17	5S4V0TU8	53DFDP7U	t	f	\N	58
210	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	6000	1000	5000	2020-05-17	YOIUT6U7	APZSVZJ1	t	f	\N	58
211	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	t	6000	1000	5000	2020-05-17	WPG6CW8K	C5G7NWWX	t	f	\N	59
212	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	t	6000	1000	5000	2020-05-17	6WI85SBL	QJ7881FL	t	f	\N	59
213	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	t	6000	1000	5000	2020-05-17	CAE8JITW	71YGQPX1	t	f	\N	59
214	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	t	6000	2000	4000	2020-05-17	1OOYXYWL	7GDR6OKI	t	f	\N	59
215	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	t	6000	2000	4000	2020-05-17	YF9HD3RA	724FA50X	t	f	\N	60
216	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	t	6000	1000	5000	2020-05-17	2037WCYF	TVDNCKUB	t	f	\N	60
217	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	t	6000	1000	5000	2020-05-17	XMEOC4M5	PHGTLDHW	t	f	\N	60
218	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	t	4000	1000	3000	2020-05-17	H9IW5D8A	GKIB5UVG	t	f	\N	60
219	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	4000	1000	3000	2020-05-17	0TD68D11	4WVW3L4B	t	f	\N	61
220	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	4000	1000	3000	2020-05-17	P1XPPACL	O6MEGILN	t	f	\N	61
221	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	4000	2000	2000	2020-05-17	F6QGZVTH	1PWXOKLU	t	f	\N	61
222	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	4000	2000	2000	2020-05-17	3PROSZTZ	KNDIEFU7	t	f	\N	61
223	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	4000	2000	2000	2020-05-17	4N16EI0G	JFTPLQ7Y	t	f	\N	62
224	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	4000	2000	2000	2020-05-17	7VGCLK2I	JF375KJ5	t	f	\N	62
225	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	4000	2000	2000	2020-05-17	YX6O7UWZ	DCT8IKK3	t	f	\N	62
226	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	6000	2000	4000	2020-05-17	WSYRHIE0	R5E10T25	t	f	\N	62
227	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	6000	2000	4000	2020-05-17	PMXV6RLL	ORR56DTB	t	f	\N	63
228	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	6000	2000	4000	2020-05-17	SXTZDV4F	38WBCAPY	t	f	\N	63
229	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	6000	1000	5000	2020-05-17	KYU81D5L	NO5E2OJB	t	f	\N	63
230	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	6000	1000	5000	2020-05-17	NB8HGFUF	CKPCS7AL	t	f	\N	63
231	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	6000	1000	5000	2020-05-17	D3GS89D4	UJRH15SA	t	f	\N	64
232	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	4000	1000	3000	2020-05-17	S0ZU184M	10X9VR5L	t	f	\N	64
233	JSA Farms	Nonpareil	33-3N	NSENFJTS1	t	4000	1000	3000	2020-05-17	EDKHT27A	WW7L12X3	t	f	\N	65
234	JSA Farms	Nonpareil	33-3N	NSENFJTS1	t	4000	2000	2000	2020-05-17	20M0DAVD	OY8NQFW3	t	f	\N	65
235	JSA Farms	Nonpareil	33-3N	NSENFJTS1	t	4000	2000	2000	2020-05-17	QPPJDJ98	WLW5MGD6	t	f	\N	65
236	JSA Farms	Nonpareil	33-3N	NSENFJTS1	t	4000	2000	2000	2020-05-17	XHU5DV6L	ZMDRVBL3	t	f	\N	65
237	JSA Farms	Nonpareil	33-3N	NSENFJTS1	f	4000	2000	2000	2020-05-17	5IH4K5QC	VOJP5VX4	t	f	\N	66
238	JSA Farms	Nonpareil	33-3N	NSENFJTS1	f	4000	2000	2000	2020-05-17	APW38OU0	187RUTV5	t	f	\N	66
239	JSA Farms	Nonpareil	33-3N	NSENFJTS1	f	4000	1000	3000	2020-05-17	489SBHQH	YJQXL0I3	t	f	\N	66
240	JSA Farms	Nonpareil	33-3N	NSENFJTS1	f	6000	1000	5000	2020-05-17	E47CLPQN	TV44UY4S	t	f	\N	66
241	JSA Farms	Nonpareil	33-3N	NSENFJTS1	t	6000	1000	5000	2020-05-17	8ISRIGYU	KQ11E699	t	f	\N	67
242	JSA Farms	Nonpareil	33-3N	NSENFJTS1	t	6000	1000	5000	2020-05-17	BID8ML99	7WLRLYIC	t	f	\N	67
243	JSA Farms	Nonpareil	33-3N	NSENFJTS1	t	6000	1000	5000	2020-05-17	04FCJ303	22FIQ684	t	f	\N	67
244	JSA Farms	Nonpareil	33-3N	NSENFJTS1	t	6000	1000	5000	2020-05-17	EYWK36LR	EPG4ML7L	t	f	\N	67
245	JSA Farms	Nonpareil	33-3N	NSENFJTS1	t	6000	1000	5000	2020-05-17	Y6ODSPY1	1V1900OM	t	f	\N	68
246	JSA Farms	Nonpareil	33-3N	NSENFJTS1	t	6000	2000	4000	2020-05-17	WE2G7EBQ	12JQT3KL	t	f	\N	68
247	JSA Farms	Nonpareil	33-3N	NSENFJTS1	t	6000	2000	4000	2020-05-17	45SB4L0O	8O77VYHV	t	f	\N	68
248	JSA Farms	Nonpareil	33-3N	NSENFJTS1	t	6000	2000	4000	2020-05-17	5AJ4H6P7	11ICTTVU	t	f	\N	68
249	JSA Farms	Nonpareil	33-3N	NSENFJTS1	f	6000	2000	4000	2020-05-17	TCSKUSCB	D4H9QSR6	t	f	\N	69
250	JSA Farms	Nonpareil	33-3N	NSENFJTS1	f	6000	2000	4000	2020-05-17	BSTF1TQK	J98G4THN	t	f	\N	69
251	JSA Farms	Nonpareil	33-3N	NSENFJTS1	f	6000	2000	4000	2020-05-17	0YUL22BN	C8JJ4T89	t	f	\N	69
252	JSA Farms	Nonpareil	33-3N	NSENFJTS1	f	6000	2000	4000	2020-05-17	RSXBWPOK	U5IQC7AC	t	f	\N	69
253	JSA Farms	Nonpareil	33-3N	NSENFJTS1	t	6000	2000	4000	2020-05-17	927YZN5R	9BNBDCJC	t	f	\N	70
254	JSA Farms	Nonpareil	33-3N	NSENFJTS1	t	6000	2000	4000	2020-05-17	1OU9WDSH	VP4K1LDF	t	f	\N	70
255	JSA Farms	Nonpareil	33-3N	NSENFJTS1	t	6000	2000	4000	2020-05-17	T7IETY2F	Y0IP9OTP	t	f	\N	70
256	JSA Farms	Nonpareil	33-3N	NSENFJTS1	t	6000	2000	4000	2020-05-17	4SC477FV	1IQ6T3KP	t	f	\N	70
257	JSA Farms	Nonpareil	33-3N	NSENFJTS1	f	4000	2000	2000	2020-05-17	MO3O3D0A	8GX0IGEU	t	f	\N	71
258	JSA Farms	Nonpareil	33-3N	NSENFJTS1	f	4000	1000	3000	2020-05-17	UYGZ7K9Y	OQGJUN85	t	f	\N	71
259	JSA Farms	Nonpareil	33-3N	NSENFJTS1	f	4000	1000	3000	2020-05-17	R4S0PX9O	UX321SG1	t	f	\N	71
260	JSA Farms	Nonpareil	33-3N	NSENFJTS1	f	4000	1000	3000	2020-05-17	LY0791V1	RQ2CATJJ	t	f	\N	71
261	JSA Farms	Nonpareil	33-3N	NSENFJTS1	f	4000	1000	3000	2020-05-17	B9R4YJ8S	PAGR1SLZ	t	f	\N	72
262	Terra Linda Farms	Nonpareil	480-Merry	NSENFJTS1	t	6000	2000	4000	2020-05-17	FYN8IR5N	4Y3EGDJZ	t	f	\N	73
263	Terra Linda Farms	Nonpareil	480-Merry	NSENFJTS1	t	6000	2000	4000	2020-05-17	86VTX8QC	LW3LYS8S	t	f	\N	73
264	Terra Linda Farms	Nonpareil	480-Merry	NSENFJTS1	t	6000	2000	4000	2020-05-17	HCV3CIHS	7R18HTEI	t	f	\N	73
265	Terra Linda Farms	Nonpareil	480-Merry	NSENFJTS1	f	6000	2000	4000	2020-05-17	0WDBVTZ7	E50VC6T0	t	f	\N	74
266	Terra Linda Farms	Nonpareil	480-Merry	NSENFJTS1	f	6000	2000	4000	2020-05-17	A9OBCVM4	VF18YC4K	t	f	\N	74
267	Bellach, Jay	Monterey	319	NSENFJTS1	f	6000	0	6000	2020-05-17	8HNF8564	KSNFYDIS	t	f	\N	267
268	Haupt & Sons  Farms	Monterey	Horton #4	NSENFJTS1	f	6000	0	6000	2020-05-17	8H126589	3KS82947	t	f	\N	261
269	Terra Linda Farms	Nonpareil	480-Merry	NSENFJTS1	f	6000	0	6000	2020-05-17	8H126589	3KS82947	f	f	\N	74
270	Terra Linda Farms	Nonpareil	480-Merry	NSENFJTS1	f	6000	0	6000	2020-05-17	8H126589	3KS82947	f	f	\N	74
271	Bellach, Jay	Monterey	319	NSENFJTS1	f	6000	0	6000	2020-05-17	8HNF8564	KSNFYDIS	t	f	\N	267
272	Bellach, Jay	Monterey	319	NSENFJTS1	f	6000	0	6000	2020-05-17	8HNF8564	KSNFYDIS	t	f	\N	267
273	Haupt & Sons  Farms	Monterey	Horton #4	NSENFJTS1	f	6000	0	6000	2020-05-17	8H126589	3KS82947	t	f	\N	261
274	JSA Farms	Nonpareil	33-3N	NSENFJTS1	f	4000	0	4000	2020-05-17	B9R4YJ8S	PAGR1SLZ	f	f	\N	72
275	JSA Farms	Nonpareil	33-3N	NSENFJTS1	f	4000	0	4000	2020-05-17	B9R4YJ8S	PAGR1SLZ	f	f	\N	72
276	JSA Farms	Nonpareil	33-3N	NSENFJTS1	f	4000	0	4000	2020-05-17	B9R4YJ8S	PAGR1SLZ	f	f	\N	72
277	Terra Linda Farms	Nonpareil	480-Merry	NSENFJTS1	t	4000	0	4000	2020-05-17	8H128299	3KS78D98	f	f	\N	73
\.

/*
Loads 267, 268, 271, 271, 273  --> Dropped off, No final weight
Loads 269, 270, 274, 275, 276, 277  --> Not dropped off, Unasssigned
Modified Grid Cells:
267	2	8	2	10	4	4	Bellach, Jay	Monterey	319	NSENFJTS1	f	f
261	2	5	2	10	4	4	Haupt & Sons Farms	Monterey	Horton #4	NSENFJTS1	f	f
74	1	18	1	30	2	4	Terra Linda Farms	Nonpareil	480-Merry	NSENFJTS1	f	f
72	1	19	2	30	1	4	JSA Farms	Nonpareil	33-3N	NSENFJTS1	f	f
73	1	18	2	30	3	4	Terra Linda Farms	Nonpareil	480-Merry	NSENFJTS1	t	f
*/

COPY "ELEVATOR" (id, grid_cell, is_available, is_deleted) FROM stdin;
1	1	t	f
2	25	t	f
3	29	t	f
4	18	t	f
5	40	t	f
\.


SELECT pg_catalog.setval('public."ADMIN_id_seq"', 4, false);
SELECT pg_catalog.setval('public."ELEVATOR_id_seq"', 6, false);
SELECT pg_catalog.setval('public."GRID_CELL_id_seq"', 268, false);
SELECT pg_catalog.setval('public."GRID_id_seq"', 3, false);
SELECT pg_catalog.setval('public."LOAD_INFO_id_seq"', 278, false);
SELECT pg_catalog.setval('public."USER_id_seq"', 11, false);