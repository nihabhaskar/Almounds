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

COPY "GRID_CELL" (id, grid, "row", col, block, fullness, curr_grower, curr_almond, curr_field, curr_handler, inshell, is_deleted) FROM stdin;
1	1	1	1	0	4	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	f	f
2	1	1	2	0	4	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	t	f
3	1	1	3	0	2	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	t	f
4	1	2	1	0	4	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	f	f
5	1	2	2	0	4	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	t	f
6	1	3	1	0	4	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	t	f
7	1	3	2	0	4	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	f	f
8	1	4	1	0	4	Haupt & Sons  Farms	Monterey	Horton #4	NSENFJTS1	t	f
9	1	4	2	0	4	Haupt & Sons  Farms	Monterey	Horton #4	NSENFJTS1	t	f
10	1	5	1	10	4	Haupt & Sons  Farms	Monterey	Horton #4	NSENFJTS1	t	f
11	1	5	2	10	3	Haupt & Sons  Farms	Monterey	Horton #4	NSENFJTS1	f	f
12	1	6	1	10	4	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	t	f
13	1	6	2	10	4	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	t	f
14	1	7	1	10	4	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	f	f
15	1	7	2	10	4	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	t	f
16	1	8	1	10	4	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	t	f
17	1	8	2	10	1	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	f	f
18	1	1	6	1	4	Burford Family Farming Co, LP	Ruby	10	NSENFJTS1	t	f
19	1	1	7	1	4	Burford Family Farming Co, LP	Ruby	10	NSENFJTS1	t	f
20	1	2	6	1	3	Burford Family Farming Co, LP	Ruby	10	NSENFJTS1	t	f
21	1	23	1	40	4	Terra Linda Farms	Aldrich	4065- Davis	NSENFJTS1	t	f
22	1	23	2	40	4	Terra Linda Farms	Aldrich	4065- Davis	NSENFJTS1	f	f
23	1	24	1	40	4	Terra Linda Farms	Aldrich	4065- Davis	NSENFJTS1	f	f
24	1	24	2	40	4	Terra Linda Farms	Aldrich	4065- Davis	NSENFJTS1	f	f
25	1	25	1	50	4	Terra Linda Farms	Aldrich	3011-11-01 00:00:00	NSENFJTS1	t	f
26	1	25	2	50	4	Terra Linda Farms	Aldrich	3011-11-01 00:00:00	NSENFJTS1	f	f
27	1	25	3	50	2	Terra Linda Farms	Aldrich	3011-11-01 00:00:00	NSENFJTS1	t	f
28	1	24	3	40	3	Rodrigues Family Limited Partnership	Aldrich	Conejo	NSENFJTS1	f	f
29	1	10	4	20	4	DLM Partners	Butte/Padre	Brooks 67-B	NSENFJTS1	t	f
30	1	10	5	21	4	DLM Partners	Butte/Padre	Brooks 67-B	NSENFJTS1	t	f
31	1	11	4	20	4	DLM Partners	Butte/Padre	Brooks 67-B	NSENFJTS1	t	f
32	1	11	5	21	1	DLM Partners	Butte/Padre	Brooks 67-B	NSENFJTS1	f	f
33	1	12	4	20	4	Hanumandla Reddy Family Trust	Butte/Padre	14	NSENFJTS1	t	f
34	1	12	5	21	2	Hanumandla Reddy Family Trust	Butte/Padre	14	NSENFJTS1	t	f
35	1	2	3	0	4	Motte Ranches Inc.	Monterey	319	NSENFJTS1	f	f
36	1	3	3	0	4	Motte Ranches Inc.	Monterey	319	NSENFJTS1	t	f
37	1	2	4	0	4	Motte Ranches Inc.	Monterey	319	NSENFJTS1	f	f
38	1	3	4	0	4	Motte Ranches Inc.	Monterey	319	NSENFJTS1	t	f
39	1	1	4	0	3	Motte Ranches Inc.	Monterey	319	NSENFJTS1	f	f
40	1	17	7	31	4	Samuelson, Ron	Wood Colony	westlawn # 2	NSENFJTS1	f	f
41	1	17	8	31	4	Samuelson, Ron	Wood Colony	westlawn # 3	NSENFJTS1	f	f
42	1	18	7	31	4	Samuelson, Ron	Wood Colony	westlawn # 4	NSENFJTS1	f	f
43	1	18	8	31	4	Samuelson, Ron	Wood Colony	westlawn # 5	NSENFJTS1	f	f
44	1	19	7	31	4	Samuelson, Ron	Wood Colony	westlawn # 6	NSENFJTS1	t	f
45	1	19	8	31	2	Samuelson, Ron	Wood Colony	westlawn # 7	NSENFJTS1	t	f
46	1	17	9	31	4	Harris, Greg or Denell	Wood Colony	Hanson Ranch	NSENFJTS1	f	f
47	1	17	10	32	4	Harris, Greg or Denell	Wood Colony	Hanson Ranch	NSENFJTS1	f	f
48	1	18	9	31	4	Harris, Greg or Denell	Wood Colony	Hanson Ranch	NSENFJTS1	t	f
49	1	18	10	32	1	Harris, Greg or Denell	Wood Colony	Hanson Ranch	NSENFJTS1	t	f
50	1	19	9	31	4	DeFreitas Farms, Inc.	Wood Colony	SP 60	NSENFJTS1	t	f
51	1	19	10	32	4	DeFreitas Farms, Inc.	Wood Colony	SP 61	NSENFJTS1	f	f
52	1	20	9	41	4	DeFreitas Farms, Inc.	Wood Colony	SP 62	NSENFJTS1	f	f
53	1	20	10	42	4	DeFreitas Farms, Inc.	Wood Colony	SP 63	NSENFJTS1	t	f
54	1	21	9	41	4	DeFreitas Farms, Inc.	Wood Colony	SP 64	NSENFJTS1	f	f
55	1	21	10	42	4	DeFreitas Farms, Inc.	Wood Colony	SP 65	NSENFJTS1	f	f
56	1	22	10	42	4	DeFreitas Farms, Inc.	Wood Colony	SP 66	NSENFJTS1	t	f
57	1	22	9	41	3	DeFreitas Farms, Inc.	Wood Colony	SP 67	NSENFJTS1	t	f
58	1	13	5	21	4	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	f
59	1	13	6	21	4	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	t	f
60	1	14	6	21	4	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	t	f
61	1	14	5	21	4	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	f
62	1	15	5	31	4	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	f
63	1	15	6	31	4	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	f
64	1	16	6	31	2	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	f
65	1	22	2	40	4	JSA Farms	Nonpareil	33-3N	NSENFJTS1	t	f
66	1	22	1	40	4	JSA Farms	Nonpareil	33-3N	NSENFJTS1	f	f
67	1	21	1	40	4	JSA Farms	Nonpareil	33-3N	NSENFJTS1	t	f
68	1	21	2	40	4	JSA Farms	Nonpareil	33-3N	NSENFJTS1	t	f
69	1	20	2	40	4	JSA Farms	Nonpareil	33-3N	NSENFJTS1	f	f
70	1	20	1	40	4	JSA Farms	Nonpareil	33-3N	NSENFJTS1	t	f
71	1	19	1	30	4	JSA Farms	Nonpareil	33-3N	NSENFJTS1	f	f
72	1	19	2	30	1	JSA Farms	Nonpareil	33-3N	NSENFJTS1	f	f
73	1	18	2	30	3	Terra Linda Farms	Nonpareil	480-Merry	NSENFJTS1	t	f
74	1	18	1	30	2	Terra Linda Farms	Nonpareil	480-Merry	NSENFJTS1	f	f
75	1	13	1	20	0	\N	\N	\N	\N	f	t
76	1	14	1	20	0	\N	\N	\N	\N	f	t
77	1	15	1	30	0	\N	\N	\N	\N	f	t
78	1	1	8	1	0	\N	\N	\N	\N	f	t
79	1	2	8	1	0	\N	\N	\N	\N	f	t
80	1	1	9	1	0	\N	\N	\N	\N	f	t
81	1	2	9	1	0	\N	\N	\N	\N	f	t
82	1	3	9	1	0	\N	\N	\N	\N	f	t
83	1	4	9	1	0	\N	\N	\N	\N	f	t
84	1	1	10	2	0	\N	\N	\N	\N	f	t
85	1	2	10	2	0	\N	\N	\N	\N	f	t
86	1	3	10	2	0	\N	\N	\N	\N	f	t
87	1	4	10	2	0	\N	\N	\N	\N	f	t
88	1	23	7	41	0	\N	\N	\N	\N	f	t
89	1	23	8	41	0	\N	\N	\N	\N	f	t
90	1	23	9	41	0	\N	\N	\N	\N	f	t
91	1	23	10	42	0	\N	\N	\N	\N	f	t
92	1	24	7	41	0	\N	\N	\N	\N	f	t
93	1	24	8	41	0	\N	\N	\N	\N	f	t
94	1	24	9	41	0	\N	\N	\N	\N	f	t
95	1	24	10	42	0	\N	\N	\N	\N	f	t
96	1	25	6	51	0	\N	\N	\N	\N	f	t
97	1	25	7	51	0	\N	\N	\N	\N	f	t
98	1	25	8	51	0	\N	\N	\N	\N	f	t
99	1	25	9	51	0	\N	\N	\N	\N	f	t
100	1	25	10	52	0	\N	\N	\N	\N	f	t
101	1	1	5	1	0	\N	\N	\N	\N	f	f
102	1	2	5	1	0	\N	\N	\N	\N	f	f
103	1	2	7	1	0	\N	\N	\N	\N	f	f
104	1	3	5	1	0	\N	\N	\N	\N	f	f
105	1	3	6	1	0	\N	\N	\N	\N	f	f
106	1	3	7	1	0	\N	\N	\N	\N	f	f
107	1	3	8	1	0	\N	\N	\N	\N	f	f
108	1	4	3	0	0	\N	\N	\N	\N	f	f
109	1	4	4	0	0	\N	\N	\N	\N	f	f
110	1	4	5	1	0	\N	\N	\N	\N	f	f
111	1	4	6	1	0	\N	\N	\N	\N	f	f
112	1	4	7	1	0	\N	\N	\N	\N	f	f
113	1	4	8	1	0	\N	\N	\N	\N	f	f
114	1	5	3	10	0	\N	\N	\N	\N	f	f
115	1	5	4	10	0	\N	\N	\N	\N	f	f
116	1	5	5	11	0	\N	\N	\N	\N	f	f
117	1	5	6	11	0	\N	\N	\N	\N	f	f
118	1	5	7	11	0	\N	\N	\N	\N	f	f
119	1	5	8	11	0	\N	\N	\N	\N	f	f
120	1	5	9	11	0	\N	\N	\N	\N	f	f
121	1	5	10	12	0	\N	\N	\N	\N	f	f
122	1	6	3	10	0	\N	\N	\N	\N	f	f
123	1	6	4	10	0	\N	\N	\N	\N	f	f
124	1	6	5	11	0	\N	\N	\N	\N	f	f
125	1	6	6	11	0	\N	\N	\N	\N	f	f
126	1	6	7	11	0	\N	\N	\N	\N	f	f
127	1	6	8	11	0	\N	\N	\N	\N	f	f
128	1	6	9	11	0	\N	\N	\N	\N	f	f
129	1	6	10	12	0	\N	\N	\N	\N	f	f
130	1	7	3	10	0	\N	\N	\N	\N	f	f
131	1	7	4	10	0	\N	\N	\N	\N	f	f
132	1	7	5	11	0	\N	\N	\N	\N	f	f
133	1	7	6	11	0	\N	\N	\N	\N	f	f
134	1	7	7	11	0	\N	\N	\N	\N	f	f
135	1	7	8	11	0	\N	\N	\N	\N	f	f
136	1	7	9	11	0	\N	\N	\N	\N	f	f
137	1	7	10	12	0	\N	\N	\N	\N	f	f
138	1	8	3	10	0	\N	\N	\N	\N	f	f
139	1	8	4	10	0	\N	\N	\N	\N	f	f
140	1	8	5	11	0	\N	\N	\N	\N	f	f
141	1	8	6	11	0	\N	\N	\N	\N	f	f
142	1	8	7	11	0	\N	\N	\N	\N	f	f
143	1	8	8	11	0	\N	\N	\N	\N	f	f
144	1	8	9	11	0	\N	\N	\N	\N	f	f
145	1	8	10	12	0	\N	\N	\N	\N	f	f
146	1	9	1	10	0	\N	\N	\N	\N	f	f
147	1	9	2	10	0	\N	\N	\N	\N	f	f
148	1	9	3	10	0	\N	\N	\N	\N	f	f
149	1	9	4	10	0	\N	\N	\N	\N	f	f
150	1	9	5	11	0	\N	\N	\N	\N	f	f
151	1	9	6	11	0	\N	\N	\N	\N	f	f
152	1	9	7	11	0	\N	\N	\N	\N	f	f
153	1	9	8	11	0	\N	\N	\N	\N	f	f
154	1	9	9	11	0	\N	\N	\N	\N	f	f
155	1	9	10	12	0	\N	\N	\N	\N	f	f
156	1	10	1	20	0	\N	\N	\N	\N	f	f
157	1	10	2	20	0	\N	\N	\N	\N	f	f
158	1	10	3	20	0	\N	\N	\N	\N	f	f
159	1	10	6	21	0	\N	\N	\N	\N	f	f
160	1	10	7	21	0	\N	\N	\N	\N	f	f
161	1	10	8	21	0	\N	\N	\N	\N	f	f
162	1	10	9	21	0	\N	\N	\N	\N	f	f
163	1	10	10	22	0	\N	\N	\N	\N	f	f
164	1	11	1	20	0	\N	\N	\N	\N	f	f
165	1	11	2	20	0	\N	\N	\N	\N	f	f
166	1	11	3	20	0	\N	\N	\N	\N	f	f
167	1	11	6	21	0	\N	\N	\N	\N	f	f
168	1	11	7	21	0	\N	\N	\N	\N	f	f
169	1	11	8	21	0	\N	\N	\N	\N	f	f
170	1	11	9	21	0	\N	\N	\N	\N	f	f
171	1	11	10	22	0	\N	\N	\N	\N	f	f
172	1	12	1	20	0	\N	\N	\N	\N	f	f
173	1	12	2	20	0	\N	\N	\N	\N	f	f
174	1	12	3	20	0	\N	\N	\N	\N	f	f
175	1	12	6	21	0	\N	\N	\N	\N	f	f
176	1	12	7	21	0	\N	\N	\N	\N	f	f
177	1	12	8	21	0	\N	\N	\N	\N	f	f
178	1	12	9	21	0	\N	\N	\N	\N	f	f
179	1	12	10	22	0	\N	\N	\N	\N	f	f
180	1	13	2	20	0	\N	\N	\N	\N	f	f
181	1	13	3	20	0	\N	\N	\N	\N	f	f
182	1	13	4	20	0	\N	\N	\N	\N	f	f
183	1	13	7	21	0	\N	\N	\N	\N	f	f
184	1	13	8	21	0	\N	\N	\N	\N	f	f
185	1	13	9	21	0	\N	\N	\N	\N	f	f
186	1	13	10	22	0	\N	\N	\N	\N	f	f
187	1	14	2	20	0	\N	\N	\N	\N	f	f
188	1	14	3	20	0	\N	\N	\N	\N	f	f
189	1	14	4	20	0	\N	\N	\N	\N	f	f
190	1	14	7	21	0	\N	\N	\N	\N	f	f
191	1	14	8	21	0	\N	\N	\N	\N	f	f
192	1	14	9	21	0	\N	\N	\N	\N	f	f
193	1	14	10	22	0	\N	\N	\N	\N	f	f
194	1	15	2	30	0	\N	\N	\N	\N	f	f
195	1	15	3	30	0	\N	\N	\N	\N	f	f
196	1	15	4	30	0	\N	\N	\N	\N	f	f
197	1	15	7	31	0	\N	\N	\N	\N	f	f
198	1	15	8	31	0	\N	\N	\N	\N	f	f
199	1	15	9	31	0	\N	\N	\N	\N	f	f
200	1	15	10	32	0	\N	\N	\N	\N	f	f
201	1	16	1	30	0	\N	\N	\N	\N	f	f
202	1	16	2	30	0	\N	\N	\N	\N	f	f
203	1	16	3	30	0	\N	\N	\N	\N	f	f
204	1	16	4	30	0	\N	\N	\N	\N	f	f
205	1	16	5	31	0	\N	\N	\N	\N	f	f
206	1	16	7	31	0	\N	\N	\N	\N	f	f
207	1	16	8	31	0	\N	\N	\N	\N	f	f
208	1	16	9	31	0	\N	\N	\N	\N	f	f
209	1	16	10	32	0	\N	\N	\N	\N	f	f
210	1	17	1	30	0	\N	\N	\N	\N	f	f
211	1	17	2	30	0	\N	\N	\N	\N	f	f
212	1	17	3	30	0	\N	\N	\N	\N	f	f
213	1	17	4	30	0	\N	\N	\N	\N	f	f
214	1	17	5	31	0	\N	\N	\N	\N	f	f
215	1	17	6	31	0	\N	\N	\N	\N	f	f
216	1	18	3	30	0	\N	\N	\N	\N	f	f
217	1	18	4	30	0	\N	\N	\N	\N	f	f
218	1	18	5	31	0	\N	\N	\N	\N	f	f
219	1	18	6	31	0	\N	\N	\N	\N	f	f
220	1	19	3	30	0	\N	\N	\N	\N	f	f
221	1	19	4	30	0	\N	\N	\N	\N	f	f
222	1	19	5	31	0	\N	\N	\N	\N	f	f
223	1	19	6	31	0	\N	\N	\N	\N	f	f
224	1	20	3	40	0	\N	\N	\N	\N	f	f
225	1	20	4	40	0	\N	\N	\N	\N	f	f
226	1	20	5	41	0	\N	\N	\N	\N	f	f
227	1	20	6	41	0	\N	\N	\N	\N	f	f
228	1	20	7	41	0	\N	\N	\N	\N	f	f
229	1	20	8	41	0	\N	\N	\N	\N	f	f
230	1	21	3	40	0	\N	\N	\N	\N	f	f
231	1	21	4	40	0	\N	\N	\N	\N	f	f
232	1	21	5	41	0	\N	\N	\N	\N	f	f
233	1	21	6	41	0	\N	\N	\N	\N	f	f
234	1	21	7	41	0	\N	\N	\N	\N	f	f
235	1	21	8	41	0	\N	\N	\N	\N	f	f
236	1	22	3	40	0	\N	\N	\N	\N	f	f
237	1	22	4	40	0	\N	\N	\N	\N	f	f
238	1	22	5	41	0	\N	\N	\N	\N	f	f
239	1	22	6	41	0	\N	\N	\N	\N	f	f
240	1	22	7	41	0	\N	\N	\N	\N	f	f
241	1	22	8	41	0	\N	\N	\N	\N	f	f
242	1	23	3	40	0	\N	\N	\N	\N	f	f
243	1	23	4	40	0	\N	\N	\N	\N	f	f
244	1	23	5	41	0	\N	\N	\N	\N	f	f
245	1	23	6	41	0	\N	\N	\N	\N	f	f
246	1	24	4	40	0	\N	\N	\N	\N	f	f
247	1	24	5	41	0	\N	\N	\N	\N	f	f
248	1	24	6	41	0	\N	\N	\N	\N	f	f
249	1	25	4	50	0	\N	\N	\N	\N	f	f
250	1	25	5	51	0	\N	\N	\N	\N	f	f
251	2	1	1	0	4	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	f	f
252	2	1	2	0	4	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	t	f
254	2	2	1	0	4	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	f	f
255	2	2	2	0	4	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	t	f
256	2	3	1	0	4	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	t	f
257	2	3	2	0	4	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	f	f
258	2	4	1	0	4	Haupt & Sons Farms	Monterey	Horton #4	NSENFJTS1	t	f
259	2	4	2	0	4	Haupt & Sons Farms	Monterey	Horton #4	NSENFJTS1	t	f
260	2	5	1	10	4	Haupt & Sons Farms	Monterey	Horton #4	NSENFJTS1	t	f
261	2	5	2	10	3	Haupt & Sons Farms	Monterey	Horton #4	NSENFJTS1	f	f
262	2	6	1	10	4	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	t	f
263	2	6	2	10	4	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	t	f
264	2	7	1	10	4	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	f	f
265	2	7	2	10	4	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	t	f
266	2	8	1	10	4	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	t	f
267	2	8	2	10	1	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	f	f
\.

COPY "USER" (id, username, password, first_name, last_name, role, language, logged_in, is_deleted) FROM stdin;
1	sbalasa	password	Sravya	Balasa	admin	en	f	f
2	nmtaylor	password	Nick	Taylor	escort	en	f	f
3	sccontre	password	Simonne	Contreras	scaler	sp	f	f
\.

COPY "LOAD_INFO" (id, grower, almond_type, field, handler, inshell, initial_weight, final_weight, total_weight, date_entered, license_plate, huller_ticket, is_dropped_off, assigned_to, cell, is_deleted) FROM stdin;
1	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	f	6000	1000	5000	2020-05-14	AO43T29J	9QB4FC50	t	\N	1	f
2	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	f	4000	1000	3000	2020-05-14	IONRUWQB	15Z8DHSG	t	\N	1	f
3	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	f	4000	2000	2000	2020-05-14	GB3IINL9	CJGCGW4U	t	\N	1	f
4	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	f	4000	2000	2000	2020-05-14	TFYR3MI4	9F5LQVG1	t	\N	1	f
5	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	t	4000	2000	2000	2020-05-14	6426KQZS	P9AQOLET	t	\N	2	f
6	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	t	6000	2000	4000	2020-05-14	CZEH7SQT	I71596EM	t	\N	2	f
7	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	t	6000	2000	4000	2020-05-14	G93DLCL0	W9FZEZHI	t	\N	2	f
8	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	t	5000	2000	3000	2020-05-14	OMXHJXJP	S5420HW4	t	\N	2	f
9	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	t	6000	2000	4000	2020-05-14	X717FHEZ	9A44IDND	t	\N	3	f
10	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	t	5000	1000	4000	2020-05-14	6UA05H7C	4SK1GRA5	t	\N	3	f
11	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	f	5000	1000	4000	2020-05-14	NV0JO1D9	TG0AI4FL	t	\N	4	f
12	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	f	5000	1000	4000	2020-05-14	LXPX6DGR	CN07W302	t	\N	4	f
13	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	f	5000	1000	4000	2020-05-14	8SMEZM1D	K9ID1T8T	t	\N	4	f
14	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	f	5000	2000	3000	2020-05-14	GROTV8RA	0FBDSKJN	t	\N	4	f
15	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	t	5000	2000	3000	2020-05-14	VHVD7YLB	N6HED2PE	t	\N	5	f
16	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	t	5000	1000	4000	2020-05-14	LS0GCDM3	6NKXK4BS	t	\N	5	f
17	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	t	5000	1000	4000	2020-05-14	5J4RMG96	UMAIOIEI	t	\N	5	f
18	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	t	5000	1000	4000	2020-05-14	N3QYE3QU	NPF60NHR	t	\N	5	f
19	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	t	5000	1000	4000	2020-05-14	9AJ1X800	3KOIW5X0	t	\N	6	f
20	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	t	5000	2000	3000	2020-05-14	D24DGKWF	MN3IFEWZ	t	\N	6	f
21	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	t	5000	2000	3000	2020-05-14	QTU4BQPW	FUHDEW7N	t	\N	6	f
22	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	t	5000	2000	3000	2020-05-14	5PX85G9F	1NOH1AIQ	t	\N	6	f
23	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	f	5000	2000	3000	2020-05-14	7IHX7100	VAZ32QQN	t	\N	7	f
24	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	f	5000	2000	3000	2020-05-14	TLGAMBE9	QEBQX3PT	t	\N	7	f
25	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	f	5000	2000	3000	2020-05-14	O01LTB6K	CIFIKDLS	t	\N	7	f
26	Khosa, Jasvir S.	Monterey	Jameson Ranch A	NSENFJTS1	f	5000	2000	3000	2020-05-14	WR0N3ZVV	O7Q6T43N	t	\N	7	f
27	Haupt & Sons  Farms	Monterey	Horton #4	NSENFJTS1	t	6000	2000	4000	2020-05-14	GTQ9ING5	Q3X55G4V	t	\N	8	f
28	Haupt & Sons  Farms	Monterey	Horton #4	NSENFJTS1	t	6000	2000	4000	2020-05-14	CJITNT9Y	VJANYKK4	t	\N	8	f
29	Haupt & Sons  Farms	Monterey	Horton #4	NSENFJTS1	t	6000	2000	4000	2020-05-14	QAKNZ77K	TMJFLBPT	t	\N	8	f
30	Haupt & Sons  Farms	Monterey	Horton #4	NSENFJTS1	t	6000	2000	4000	2020-05-14	IA4BL28M	GRH1F9LK	t	\N	8	f
31	Haupt & Sons  Farms	Monterey	Horton #4	NSENFJTS1	t	6000	2000	4000	2020-05-14	7IGPAJ3P	IEATEOVN	t	\N	9	f
32	Haupt & Sons  Farms	Monterey	Horton #4	NSENFJTS1	t	6000	2000	4000	2020-05-14	73804EGQ	UQA0CO8L	t	\N	9	f
33	Haupt & Sons  Farms	Monterey	Horton #4	NSENFJTS1	t	6000	2000	4000	2020-05-14	9M4NJ2OC	1EGDELPI	t	\N	9	f
34	Haupt & Sons  Farms	Monterey	Horton #4	NSENFJTS1	t	6000	1000	5000	2020-05-14	G6U4YPEM	K5VZHXUL	t	\N	9	f
35	Haupt & Sons  Farms	Monterey	Horton #4	NSENFJTS1	t	6000	1000	5000	2020-05-14	834VTBMZ	QPVFAKFI	t	\N	10	f
36	Haupt & Sons  Farms	Monterey	Horton #4	NSENFJTS1	t	4000	1000	3000	2020-05-14	LT2NSZM4	OWTOGH1N	t	\N	10	f
37	Haupt & Sons  Farms	Monterey	Horton #4	NSENFJTS1	t	6000	1000	5000	2020-05-15	V2BHOH1O	51DDTEGZ	t	\N	10	f
38	Haupt & Sons  Farms	Monterey	Horton #4	NSENFJTS1	t	6000	2000	4000	2020-05-15	37HFFSLH	647Q55O3	t	\N	10	f
39	Haupt & Sons  Farms	Monterey	Horton #4	NSENFJTS1	f	6000	2000	4000	2020-05-15	JHEUJP53	UQDTWJ42	t	\N	11	f
40	Haupt & Sons  Farms	Monterey	Horton #4	NSENFJTS1	f	6000	2000	4000	2020-05-15	PRL6OT3R	QE80HUP6	t	\N	11	f
41	Haupt & Sons  Farms	Monterey	Horton #4	NSENFJTS1	f	6000	2000	4000	2020-05-15	WSFTBHEF	G2WAX6WK	t	\N	11	f
42	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	t	6000	2000	4000	2020-05-15	QSNDW7KN	V6UFUYO0	t	\N	12	f
43	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	t	6000	2000	4000	2020-05-15	C2RD6H7X	U5Q3T1OG	t	\N	12	f
44	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	t	6000	2000	4000	2020-05-15	WVPTTA09	PIW9VVGU	t	\N	12	f
45	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	t	6000	2000	4000	2020-05-15	4AE94Z5W	E2RH4NHL	t	\N	12	f
46	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	t	5000	2000	3000	2020-05-15	CSUYAC5Q	MI4PHW5H	t	\N	13	f
47	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	t	5000	2000	3000	2020-05-15	TYKHTZP9	27FEVV8M	t	\N	13	f
48	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	t	5000	2000	3000	2020-05-15	QKSX96EO	X1U464TG	t	\N	13	f
49	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	t	5000	2000	3000	2020-05-15	1YFVN2O8	PWRN8UTW	t	\N	13	f
50	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	f	5000	1000	4000	2020-05-15	FYVRVYU2	B84F3XR1	t	\N	14	f
51	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	f	5000	1000	4000	2020-05-15	JAWXBHIS	8V2HELEI	t	\N	14	f
52	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	f	5000	1000	4000	2020-05-15	C78OYIMG	3WXVSXOU	t	\N	14	f
53	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	f	5000	1000	4000	2020-05-15	RGVVTENY	S44O1KEI	t	\N	14	f
54	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	t	6000	1000	5000	2020-05-15	DEZV908Y	XTXQC3GT	t	\N	15	f
55	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	t	6000	1000	5000	2020-05-15	MC5LHYKH	79C7PU6P	t	\N	15	f
56	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	t	6000	2000	4000	2020-05-15	8UKK60UR	69GE6QQL	t	\N	15	f
57	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	t	6000	2000	4000	2020-05-15	2490R2AO	6L0C98MV	t	\N	15	f
58	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	t	6000	2000	4000	2020-05-15	Z82YBOPR	6ZQ6JUE2	t	\N	16	f
59	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	t	6000	2000	4000	2020-05-15	IKNDARF4	TGP1EIU5	t	\N	16	f
60	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	t	6000	2000	4000	2020-05-15	4NPONJOU	ECQUFQBY	t	\N	16	f
61	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	t	4000	2000	2000	2020-05-15	NVQ1RLD3	D5YH4B62	t	\N	16	f
62	Bellach, Jay	Monterey	2020-03-04 00:00:00	NSENFJTS1	f	4000	2000	2000	2020-05-15	IOQR6XVV	SWDXOQG0	t	\N	17	f
63	Burford Family Farming Co, LP	Ruby	10	NSENFJTS1	t	4000	2000	2000	2020-05-15	T0IRN5JA	GEJ5OYHC	t	\N	18	f
64	Burford Family Farming Co, LP	Ruby	10	NSENFJTS1	t	4000	2000	2000	2020-05-15	0K10PFIN	1A5WLNIJ	t	\N	18	f
65	Burford Family Farming Co, LP	Ruby	10	NSENFJTS1	t	4000	2000	2000	2020-05-15	CF2OFC3S	TRCMEY57	t	\N	18	f
66	Burford Family Farming Co, LP	Ruby	10	NSENFJTS1	t	4000	2000	2000	2020-05-15	915OOFGC	QDFILVYR	t	\N	18	f
67	Burford Family Farming Co, LP	Ruby	10	NSENFJTS1	t	4000	2000	2000	2020-05-15	JYTEOILP	A4KM9B4B	t	\N	19	f
68	Burford Family Farming Co, LP	Ruby	10	NSENFJTS1	t	4000	2000	2000	2020-05-15	VBI47NO4	0EZ6JPKJ	t	\N	19	f
69	Burford Family Farming Co, LP	Ruby	10	NSENFJTS1	t	4000	2000	2000	2020-05-15	X6Q1PB5O	UN8XDXGB	t	\N	19	f
70	Burford Family Farming Co, LP	Ruby	10	NSENFJTS1	t	4000	2000	2000	2020-05-15	CRATORO5	P8NQ6T26	t	\N	19	f
71	Burford Family Farming Co, LP	Ruby	10	NSENFJTS1	t	4000	2000	2000	2020-05-15	KQSFJTDE	3RXXDSBM	t	\N	20	f
72	Burford Family Farming Co, LP	Ruby	10	NSENFJTS1	t	4000	2000	2000	2020-05-15	LJT1U4S8	MOJH3Y9W	t	\N	20	f
73	Burford Family Farming Co, LP	Ruby	10	NSENFJTS1	t	4000	2000	2000	2020-05-15	VMPSL6WL	IMCRUF58	t	\N	20	f
74	Terra Linda Farms	Aldrich	4065- Davis	NSENFJTS1	t	6000	2000	4000	2020-05-15	FYINARTZ	0SCANJZM	t	\N	21	f
75	Terra Linda Farms	Aldrich	4065- Davis	NSENFJTS1	t	6000	2000	4000	2020-05-15	N1WNGV36	XGBXHZ49	t	\N	21	f
76	Terra Linda Farms	Aldrich	4065- Davis	NSENFJTS1	t	6000	1000	5000	2020-05-15	APU2O1KW	3ZCT8ZQJ	t	\N	21	f
77	Terra Linda Farms	Aldrich	4065- Davis	NSENFJTS1	t	6000	1000	5000	2020-05-15	N4S96GNB	0EYMHOHE	t	\N	21	f
78	Terra Linda Farms	Aldrich	4065- Davis	NSENFJTS1	f	6000	1000	5000	2020-05-15	1QQUAR9F	GW8XPUQW	t	\N	22	f
79	Terra Linda Farms	Aldrich	4065- Davis	NSENFJTS1	f	6000	1000	5000	2020-05-15	5509YU5S	0GKNY2GN	t	\N	22	f
80	Terra Linda Farms	Aldrich	4065- Davis	NSENFJTS1	f	6000	1000	5000	2020-05-15	KCYTAGGE	CZC6WALT	t	\N	22	f
81	Terra Linda Farms	Aldrich	4065- Davis	NSENFJTS1	f	6000	2000	4000	2020-05-15	1RAWKKFN	ICHA2O3K	t	\N	22	f
82	Terra Linda Farms	Aldrich	4065- Davis	NSENFJTS1	f	6000	2000	4000	2020-05-15	YYM2P3RZ	EPDCL70L	t	\N	23	f
83	Terra Linda Farms	Aldrich	4065- Davis	NSENFJTS1	f	6000	1000	5000	2020-05-15	VGTK4DMQ	89QBRCY9	t	\N	23	f
84	Terra Linda Farms	Aldrich	4065- Davis	NSENFJTS1	f	6000	1000	5000	2020-05-15	K5ZEOATE	VRRBFDZ8	t	\N	23	f
85	Terra Linda Farms	Aldrich	4065- Davis	NSENFJTS1	f	4000	1000	3000	2020-05-15	QHWYS9F7	BW2TWRPW	t	\N	23	f
86	Terra Linda Farms	Aldrich	4065- Davis	NSENFJTS1	f	4000	1000	3000	2020-05-15	IG6F55T0	JCXX0EOF	t	\N	24	f
87	Terra Linda Farms	Aldrich	4065- Davis	NSENFJTS1	f	4000	1000	3000	2020-05-15	TG3DALHD	OZZ02682	t	\N	24	f
88	Terra Linda Farms	Aldrich	4065- Davis	NSENFJTS1	f	4000	2000	2000	2020-05-15	YPJ2L5CS	0BRZN87Q	t	\N	24	f
89	Terra Linda Farms	Aldrich	4065- Davis	NSENFJTS1	f	4000	2000	2000	2020-05-15	ZCKOGWSA	W4AS65X3	t	\N	24	f
90	Terra Linda Farms	Aldrich	3011-11-01 00:00:00	NSENFJTS1	t	4000	2000	2000	2020-05-15	9UB61NZY	J6M48KOM	t	\N	25	f
91	Terra Linda Farms	Aldrich	3011-11-01 00:00:00	NSENFJTS1	t	4000	2000	2000	2020-05-15	VBLVJL0X	AFQTP83K	t	\N	25	f
92	Terra Linda Farms	Aldrich	3011-11-01 00:00:00	NSENFJTS1	t	4000	2000	2000	2020-05-15	9MN1BGZO	1OCX9X1V	t	\N	25	f
93	Terra Linda Farms	Aldrich	3011-11-01 00:00:00	NSENFJTS1	t	6000	2000	4000	2020-05-15	HLDDILJO	4QT4E0E2	t	\N	25	f
94	Terra Linda Farms	Aldrich	3011-11-01 00:00:00	NSENFJTS1	f	6000	2000	4000	2020-05-15	6VR6B5FU	BH8SJAVY	t	\N	26	f
95	Terra Linda Farms	Aldrich	3011-11-01 00:00:00	NSENFJTS1	f	6000	2000	4000	2020-05-16	MGIWGA3R	X61IEYV5	t	\N	26	f
96	Terra Linda Farms	Aldrich	3011-11-01 00:00:00	NSENFJTS1	f	6000	1000	5000	2020-05-16	HUL4DZGD	0AABUD1M	t	\N	26	f
97	Terra Linda Farms	Aldrich	3011-11-01 00:00:00	NSENFJTS1	f	6000	1000	5000	2020-05-16	06KXJTPN	GLLEDPXZ	t	\N	26	f
98	Terra Linda Farms	Aldrich	3011-11-01 00:00:00	NSENFJTS1	t	6000	1000	5000	2020-05-16	1J9SJX9V	B81SXZCX	t	\N	27	f
99	Terra Linda Farms	Aldrich	3011-11-01 00:00:00	NSENFJTS1	t	6000	1000	5000	2020-05-16	L5CVJFWH	WWQSLEVG	t	\N	27	f
100	Rodrigues Family Limited Partnership	Aldrich	Conejo	NSENFJTS1	f	6000	1000	5000	2020-05-16	LSOAZMQJ	OPUEUI5O	t	\N	28	f
101	Rodrigues Family Limited Partnership	Aldrich	Conejo	NSENFJTS1	f	4000	1000	3000	2020-05-16	QD143ATU	GKR4M8IW	t	\N	28	f
102	Rodrigues Family Limited Partnership	Aldrich	Conejo	NSENFJTS1	f	4000	1000	3000	2020-05-16	H3ZI9XOC	BHNYIEY7	t	\N	28	f
103	DLM Partners	Butte/Padre	Brooks 67-B	NSENFJTS1	t	4000	2000	2000	2020-05-16	T754EUFZ	E5HC0XQY	t	\N	29	f
104	DLM Partners	Butte/Padre	Brooks 67-B	NSENFJTS1	t	4000	2000	2000	2020-05-16	BIOLJD94	BN9AZMCO	t	\N	29	f
105	DLM Partners	Butte/Padre	Brooks 67-B	NSENFJTS1	t	4000	2000	2000	2020-05-16	ON9DVBMV	DTDBVLTG	t	\N	29	f
106	DLM Partners	Butte/Padre	Brooks 67-B	NSENFJTS1	t	4000	2000	2000	2020-05-16	1KTU2YM9	V46BEA4P	t	\N	29	f
107	DLM Partners	Butte/Padre	Brooks 67-B	NSENFJTS1	t	4000	2000	2000	2020-05-16	G3BVYVL2	HFH40NWF	t	\N	30	f
108	DLM Partners	Butte/Padre	Brooks 67-B	NSENFJTS1	t	4000	1000	3000	2020-05-16	1FAM6KH0	1HPG8YUD	t	\N	30	f
109	DLM Partners	Butte/Padre	Brooks 67-B	NSENFJTS1	t	6000	1000	5000	2020-05-16	JN7V6IIS	IADGDLR9	t	\N	30	f
110	DLM Partners	Butte/Padre	Brooks 67-B	NSENFJTS1	t	6000	1000	5000	2020-05-16	BYKQQUVU	W6DCIZGE	t	\N	30	f
111	DLM Partners	Butte/Padre	Brooks 67-B	NSENFJTS1	t	6000	1000	5000	2020-05-16	9ENC3222	XPMN3D0R	t	\N	31	f
112	DLM Partners	Butte/Padre	Brooks 67-B	NSENFJTS1	t	6000	1000	5000	2020-05-16	7IBGPD5N	AOLC12HO	t	\N	31	f
113	DLM Partners	Butte/Padre	Brooks 67-B	NSENFJTS1	t	6000	1000	5000	2020-05-16	N8YFOKID	DBOY55WQ	t	\N	31	f
114	DLM Partners	Butte/Padre	Brooks 67-B	NSENFJTS1	t	6000	1000	5000	2020-05-16	6KZPN1T9	Y9XQ8PN2	t	\N	31	f
115	DLM Partners	Butte/Padre	Brooks 67-B	NSENFJTS1	f	6000	2000	4000	2020-05-16	VCXE5VEO	FX7OO62O	t	\N	32	f
116	Hanumandla Reddy Family Trust	Butte/Padre	14	NSENFJTS1	t	6000	2000	4000	2020-05-16	YLRW64PN	NJ4BUYSX	t	\N	33	f
117	Hanumandla Reddy Family Trust	Butte/Padre	14	NSENFJTS1	t	6000	2000	4000	2020-05-16	8BQUSB80	OMEVZ6VW	t	\N	33	f
118	Hanumandla Reddy Family Trust	Butte/Padre	14	NSENFJTS1	t	6000	2000	4000	2020-05-16	Z2O43608	4PXNISLY	t	\N	33	f
119	Hanumandla Reddy Family Trust	Butte/Padre	14	NSENFJTS1	t	6000	2000	4000	2020-05-16	QY9XKQF9	88G1M8Q9	t	\N	33	f
120	Hanumandla Reddy Family Trust	Butte/Padre	14	NSENFJTS1	t	6000	2000	4000	2020-05-16	OC4RNF9Q	Y607XFG5	t	\N	34	f
121	Hanumandla Reddy Family Trust	Butte/Padre	14	NSENFJTS1	t	6000	2000	4000	2020-05-16	8AEX65XR	Q3XVLIV0	t	\N	34	f
122	Motte Ranches Inc.	Monterey	319	NSENFJTS1	f	6000	2000	4000	2020-05-16	CXCVMITZ	0RO4UX7T	t	\N	35	f
123	Motte Ranches Inc.	Monterey	319	NSENFJTS1	f	6000	2000	4000	2020-05-16	NI0HULGJ	LYLCGNG4	t	\N	35	f
124	Motte Ranches Inc.	Monterey	319	NSENFJTS1	f	6000	2000	4000	2020-05-16	IK0KZ3G1	YAOQKFBF	t	\N	35	f
125	Motte Ranches Inc.	Monterey	319	NSENFJTS1	f	6000	2000	4000	2020-05-16	JLZN4WZP	R7MUG5W1	t	\N	35	f
126	Motte Ranches Inc.	Monterey	319	NSENFJTS1	t	4000	2000	2000	2020-05-16	P50II9G9	3CWXSOBS	t	\N	36	f
127	Motte Ranches Inc.	Monterey	319	NSENFJTS1	t	4000	1000	3000	2020-05-16	EGFX55TK	KRROG105	t	\N	36	f
128	Motte Ranches Inc.	Monterey	319	NSENFJTS1	t	4000	1000	3000	2020-05-16	XH6O4ROP	FD7XFSWZ	t	\N	36	f
129	Motte Ranches Inc.	Monterey	319	NSENFJTS1	t	4000	1000	3000	2020-05-16	DYAAMI2S	DZLUQPV6	t	\N	36	f
130	Motte Ranches Inc.	Monterey	319	NSENFJTS1	f	4000	1000	3000	2020-05-16	27SMLGTQ	S8ID6FMI	t	\N	37	f
131	Motte Ranches Inc.	Monterey	319	NSENFJTS1	f	6000	2000	4000	2020-05-16	TTML8WN1	7QXBKTBW	t	\N	37	f
132	Motte Ranches Inc.	Monterey	319	NSENFJTS1	f	6000	2000	4000	2020-05-16	73VL4VHM	5VQQC3D9	t	\N	37	f
133	Motte Ranches Inc.	Monterey	319	NSENFJTS1	f	6000	2000	4000	2020-05-16	RURVE480	FJ18RDN4	t	\N	37	f
134	Motte Ranches Inc.	Monterey	319	NSENFJTS1	t	4000	1000	3000	2020-05-17	fO43T29J	9QB4FC21	t	\N	39	f
135	Motte Ranches Inc.	Monterey	319	NSENFJTS1	t	4000	1000	3000	2020-05-17	FONRUWQB	15Z8DH32	t	\N	39	f
136	Motte Ranches Inc.	Monterey	319	NSENFJTS1	t	4000	2000	2000	2020-05-17	GB3IINLF7	CJGCGW423	t	\N	39	f
137	Motte Ranches Inc.	Monterey	319	NSENFJTS1	t	4000	2000	2000	2020-05-17	TFYR3MI4	9F5LQVG2	t	\N	39	f
138	Motte Ranches Inc.	Monterey	319	NSENFJTS1	f	4000	2000	2000	2020-05-17	6426KQZF	P9AQOL34	t	\N	40	f
139	Motte Ranches Inc.	Monterey	319	NSENFJTS1	f	4000	2000	2000	2020-05-17	CZEH7SQF	I7159623	t	\N	40	f
140	Motte Ranches Inc.	Monterey	319	NSENFJTS1	f	6000	2000	4000	2020-05-17	G93DLCLF	W9FZEZ34	t	\N	40	f
141	Samuelson, Ron	Wood Colony	westlawn # 2	NSENFJTS1	f	6000	2000	4000	2020-05-17	OMXHJXJF	S5420H32	t	\N	41	f
142	Samuelson, Ron	Wood Colony	westlawn # 2	NSENFJTS1	f	6000	2000	4000	2020-05-17	X717FHEF	9A44ID21	t	\N	41	f
143	Samuelson, Ron	Wood Colony	westlawn # 2	NSENFJTS1	f	6000	1000	5000	2020-05-17	X717F9EF	4SK1GR12	t	\N	41	f
144	Samuelson, Ron	Wood Colony	westlawn # 2	NSENFJTS1	f	6000	1000	5000	2020-05-17	NV0JO1F	TG0AI421	t	\N	41	f
145	Samuelson, Ron	Wood Colony	westlawn # 3	NSENFJTS1	f	6000	1000	5000	2020-05-17	LXPX6DGF	CN07W354	t	\N	42	f
146	Samuelson, Ron	Wood Colony	westlawn # 3	NSENFJTS1	f	6000	1000	5000	2020-05-17	8SMEZM1F	K9ID1T43	t	\N	42	f
147	Samuelson, Ron	Wood Colony	westlawn # 3	NSENFJTS1	f	6000	2000	4000	2020-05-17	8SMEZ91F	0FBDSK43	t	\N	42	f
148	Samuelson, Ron	Wood Colony	westlawn # 3	NSENFJTS1	f	6000	2000	4000	2020-05-17	VHVD7YLB	N6HED234	t	\N	42	f
149	Samuelson, Ron	Wood Colony	westlawn # 4	NSENFJTS1	f	6000	1000	5000	2020-05-17	LS0GCDM4	6NKXK443	t	\N	43	f
150	Samuelson, Ron	Wood Colony	westlawn # 4	NSENFJTS1	f	6000	1000	5000	2020-05-17	5J4RMG97	UMAIOI34	t	\N	43	f
151	Samuelson, Ron	Wood Colony	westlawn # 4	NSENFJTS1	f	4000	1000	3000	2020-05-17	N3QYE3Q5	NPF60N43	t	\N	43	f
152	Samuelson, Ron	Wood Colony	westlawn # 4	NSENFJTS1	f	4000	1000	3000	2020-05-17	9AJ1X801	3KOIW543	t	\N	43	f
153	Samuelson, Ron	Wood Colony	westlawn # 5	NSENFJTS1	f	4000	2000	2000	2020-05-17	D24DGKW4	MN3IFE43	t	\N	44	f
154	Samuelson, Ron	Wood Colony	westlawn # 5	NSENFJTS1	f	4000	2000	2000	2020-05-17	QTU4BQP3	FUHDEW21	t	\N	44	f
155	Samuelson, Ron	Wood Colony	westlawn # 5	NSENFJTS1	f	4000	2000	2000	2020-05-17	5PX85G9Q	1NOH1AI21	t	\N	44	f
156	Samuelson, Ron	Wood Colony	westlawn # 5	NSENFJTS1	f	4000	2000	2000	2020-05-17	7IHX7101	VAZ32Q21	t	\N	44	f
157	Samuelson, Ron	Wood Colony	westlawn # 6	NSENFJTS1	t	4000	2000	2000	2020-05-17	TLGAMBE7	QEBQX321	t	\N	45	f
158	Samuelson, Ron	Wood Colony	westlawn # 6	NSENFJTS1	t	4000	2000	2000	2020-05-17	O01LTB6L	CIFIKDLS32	t	\N	45	f
159	Samuelson, Ron	Wood Colony	westlawn # 6	NSENFJTS1	t	6000	2000	4000	2020-05-17	WR0N3ZVY	O7Q6T443	t	\N	45	f
160	Samuelson, Ron	Wood Colony	westlawn # 6	NSENFJTS1	t	6000	2000	4000	2020-05-17	GTQ9ING6	Q3X55G21	t	\N	45	f
161	Samuelson, Ron	Wood Colony	westlawn # 7	NSENFJTS1	t	6000	2000	4000	2020-05-17	CJITNT9YZ	VJANYKK32	t	\N	46	f
162	Samuelson, Ron	Wood Colony	westlawn # 7	NSENFJTS1	t	6000	2000	4000	2020-05-17	QAKNZ77J	TMJFLB2	t	\N	46	f
163	Harris, Greg or Denell	Wood Colony	Hanson Ranch	NSENFJTS1	f	6000	2000	4000	2020-05-17	IA4BL286	GRH1F9L3	t	\N	47	f
164	Harris, Greg or Denell	Wood Colony	Hanson Ranch	NSENFJTS1	f	6000	2000	4000	2020-05-17	7IGPAJ3PL	IEATEOV3	t	\N	47	f
165	Harris, Greg or Denell	Wood Colony	Hanson Ranch	NSENFJTS1	f	6000	2000	4000	2020-05-17	73804EGJ	UQA0CO32	t	\N	47	f
166	Harris, Greg or Denell	Wood Colony	Hanson Ranch	NSENFJTS1	f	6000	2000	4000	2020-05-17	9M4NJ2OD	1EGDELP2	t	\N	47	f
167	Harris, Greg or Denell	Wood Colony	Hanson Ranch	NSENFJTS1	f	4000	1000	3000	2020-05-17	G6U4YPEL	K5VZHXU2	t	\N	48	f
168	Harris, Greg or Denell	Wood Colony	Hanson Ranch	NSENFJTS1	f	4000	1000	3000	2020-05-17	834VTBMY	QPVFAKF21	t	\N	48	f
169	Harris, Greg or Denell	Wood Colony	Hanson Ranch	NSENFJTS1	f	4000	1000	3000	2020-05-17	LT2NSZM5	OWTOGH21	t	\N	48	f
170	Harris, Greg or Denell	Wood Colony	Hanson Ranch	NSENFJTS1	f	4000	1000	3000	2020-05-17	V2BHOH1W	51DDTE65	t	\N	48	f
171	Harris, Greg or Denell	Wood Colony	Hanson Ranch	NSENFJTS1	t	4000	2000	2000	2020-05-17	37HFFSLM	647Q555	t	\N	49	f
172	Harris, Greg or Denell	Wood Colony	Hanson Ranch	NSENFJTS1	t	4000	2000	2000	2020-05-17	JHEUJP531	UQDTWJ465	t	\N	49	f
173	Harris, Greg or Denell	Wood Colony	Hanson Ranch	NSENFJTS1	t	4000	2000	2000	2020-05-17	PRL6OT3RL	QE80HU75	t	\N	49	f
174	Harris, Greg or Denell	Wood Colony	Hanson Ranch	NSENFJTS1	t	4000	2000	2000	2020-05-17	WSFTBHEFJ	G2WAX686	t	\N	49	f
175	Harris, Greg or Denell	Wood Colony	Hanson Ranch	NSENFJTS1	t	4000	2000	2000	2020-05-17	QSNDW7K	V6UFUY90	t	\N	50	f
176	DeFreitas Farms, Inc.	Wood Colony	SP 60	NSENFJTS1	t	4000	2000	2000	2020-05-17	C2RD6H7Y	U5Q3T192	t	\N	51	f
177	DeFreitas Farms, Inc.	Wood Colony	SP 60	NSENFJTS1	t	4000	2000	2000	2020-05-17	WVPTTA08	PIW9VVG9	t	\N	51	f
178	DeFreitas Farms, Inc.	Wood Colony	SP 60	NSENFJTS1	t	6000	2000	4000	2020-05-17	4AE94Z5Y	E2RH4NH43	t	\N	51	f
179	DeFreitas Farms, Inc.	Wood Colony	SP 60	NSENFJTS1	t	6000	2000	4000	2020-05-17	CSUYAC5P	MI4PHW3	t	\N	51	f
180	DeFreitas Farms, Inc.	Wood Colony	SP 61	NSENFJTS1	f	6000	2000	4000	2020-05-17	TYKHTZP8	27FEVV2	t	\N	52	f
181	DeFreitas Farms, Inc.	Wood Colony	SP 61	NSENFJTS1	f	6000	2000	4000	2020-05-17	QKSX96EI	X1U464T2	t	\N	52	f
182	DeFreitas Farms, Inc.	Wood Colony	SP 61	NSENFJTS1	f	6000	2000	4000	2020-05-17	1YFVN2OP	PWRN8U2	t	\N	52	f
183	DeFreitas Farms, Inc.	Wood Colony	SP 61	NSENFJTS1	f	6000	1000	5000	2020-05-17	FYVRVYU3	B84F3XR2	t	\N	52	f
184	DeFreitas Farms, Inc.	Wood Colony	SP 62	NSENFJTS1	f	6000	1000	5000	2020-05-17	JAWXBHIK	8V2HELE3	t	\N	53	f
185	DeFreitas Farms, Inc.	Wood Colony	SP 62	NSENFJTS1	f	6000	1000	5000	2020-05-17	C78OYIML	3WXVSX76	t	\N	53	f
186	DeFreitas Farms, Inc.	Wood Colony	SP 62	NSENFJTS1	f	6000	1000	5000	2020-05-17	RGVVTENQ	S44O1K6	t	\N	53	f
187	DeFreitas Farms, Inc.	Wood Colony	SP 62	NSENFJTS1	f	6000	1000	5000	2020-05-17	DEZV908Q	XTXQC3G8	t	\N	53	f
188	DeFreitas Farms, Inc.	Wood Colony	SP 63	NSENFJTS1	t	6000	1000	5000	2020-05-17	MC5LHYKQ	79C7PU64	t	\N	54	f
189	DeFreitas Farms, Inc.	Wood Colony	SP 63	NSENFJTS1	t	4000	2000	2000	2020-05-17	8UKK60UQ	69GE6QQ2	t	\N	54	f
190	DeFreitas Farms, Inc.	Wood Colony	SP 63	NSENFJTS1	t	4000	2000	2000	2020-05-17	2490R2AQ	6L0C98M3	t	\N	54	f
191	DeFreitas Farms, Inc.	Wood Colony	SP 63	NSENFJTS1	t	4000	2000	2000	2020-05-17	Z82YBOPQ	6ZQ6JU23	t	\N	54	f
192	DeFreitas Farms, Inc.	Wood Colony	SP 64	NSENFJTS1	f	4000	2000	2000	2020-05-17	IKNDARFQ	TGP1EI32	t	\N	55	f
193	DeFreitas Farms, Inc.	Wood Colony	SP 64	NSENFJTS1	f	4000	2000	2000	2020-05-17	4NPONJOQ	ECQUFQ34	t	\N	55	f
194	DeFreitas Farms, Inc.	Wood Colony	SP 64	NSENFJTS1	f	4000	2000	2000	2020-05-17	NVQ1RLDQ	D5YH4B63	t	\N	55	f
195	DeFreitas Farms, Inc.	Wood Colony	SP 64	NSENFJTS1	f	4000	1000	3000	2020-05-17	IOQR6XVQ	SWDXOQ34	t	\N	55	f
196	DeFreitas Farms, Inc.	Wood Colony	SP 65	NSENFJTS1	f	4000	1000	3000	2020-05-17	T0IRN5JQ	GEJ5OY32	t	\N	56	f
197	DeFreitas Farms, Inc.	Wood Colony	SP 65	NSENFJTS1	f	6000	2000	4000	2020-05-17	0K10PFINQ	1A5WLN54	t	\N	56	f
198	DeFreitas Farms, Inc.	Wood Colony	SP 65	NSENFJTS1	f	6000	2000	4000	2020-05-17	CF2OFC3Q	TRCMEY34	t	\N	56	f
199	DeFreitas Farms, Inc.	Wood Colony	SP 65	NSENFJTS1	f	6000	2000	4000	2020-05-17	915OOFGQ	QDFILV23	t	\N	56	f
200	DeFreitas Farms, Inc.	Wood Colony	SP 66	NSENFJTS1	t	6000	2000	4000	2020-05-17	JYTEOILPQ	A4KM9B23	t	\N	56	f
201	DeFreitas Farms, Inc.	Wood Colony	SP 66	NSENFJTS1	t	6000	2000	4000	2020-05-17	VBI47NO4Q	0EZ6JPK53	t	\N	57	f
202	DeFreitas Farms, Inc.	Wood Colony	SP 66	NSENFJTS1	t	6000	2000	4000	2020-05-17	X6Q1PB5OQ	UN8XDX23	t	\N	57	f
203	DeFreitas Farms, Inc.	Wood Colony	SP 66	NSENFJTS1	t	6000	2000	4000	2020-05-17	CRATORO5Q	P8NQ6T2	t	\N	57	f
204	DeFreitas Farms, Inc.	Wood Colony	SP 67	NSENFJTS1	t	6000	1000	5000	2020-05-17	KQSFJTDEQ	3RXXDSB2	t	\N	57	f
205	DeFreitas Farms, Inc.	Wood Colony	SP 67	NSENFJTS1	t	4000	1000	3000	2020-05-17	LJT1U4SQ	MOJH3Y2	t	\N	58	f
206	DeFreitas Farms, Inc.	Wood Colony	SP 67	NSENFJTS1	t	4000	1000	3000	2020-05-17	VMPSL6WLQ	IMCRUF2	t	\N	58	f
207	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	4000	1000	3000	2020-05-17	FYINARTZQ	0SCANJZ34	t	\N	58	f
208	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	4000	2000	2000	2020-05-17	N1WNGV32	XGBXHZ2	t	\N	59	f
209	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	4000	2000	2000	2020-05-17	APU2O1K2	XGBXH32	t	\N	59	f
210	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	4000	1000	3000	2020-05-17	N4S96GNL	0EYMHOH22	t	\N	59	f
211	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	t	4000	1000	3000	2020-05-17	1QQUAR9O	GW8XPUQ32	t	\N	59	f
212	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	t	4000	1000	3000	2020-05-17	5509YU5P	0GKNY276	t	\N	60	f
213	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	t	4000	1000	3000	2020-05-17	KCYTAGGL	CZC6WAL32	t	\N	60	f
214	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	t	4000	2000	2000	2020-05-17	1RAWKKFO	ICHA2O321	t	\N	60	f
215	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	t	4000	2000	2000	2020-05-17	YYM2P3RP	EPDCL7032	t	\N	60	f
216	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	t	6000	2000	4000	2020-05-17	VGTK4DML	89QBRC12	t	\N	61	f
217	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	t	6000	2000	4000	2020-05-17	K5ZEOATM	VRRBFD21	t	\N	61	f
218	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	t	6000	2000	4000	2020-05-17	QHWYS9F9	BW2TWR30	t	\N	61	f
219	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	6000	2000	4000	2020-05-17	IG6F55T1	JCXX0EO90	t	\N	61	f
220	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	6000	2000	4000	2020-05-17	TG3DALH1	OZZ02632	t	\N	62	f
221	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	6000	2000	4000	2020-05-17	YPJ2L5C2	0BRZN876	t	\N	62	f
222	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	6000	2000	4000	2020-05-17	ZCKOGWS2	W4AS6565	t	\N	62	f
223	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	6000	2000	4000	2020-05-17	9UB61NZ22	J6M48K97	t	\N	62	f
224	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	6000	2000	4000	2020-05-17	VBLVJL01	AFQTP870	t	\N	63	f
225	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	6000	2000	4000	2020-05-17	9MN1BG4	1OCX9X50	t	\N	63	f
226	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	6000	2000	4000	2020-05-17	9MN1BG2	4QT4E040	t	\N	63	f
227	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	4000	2000	2000	2020-05-17	6VR6B5FD	BH8SJA50	t	\N	63	f
228	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	4000	1000	3000	2020-05-17	MGIWGA3Z	X61IEYV95	t	\N	64	f
229	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	4000	1000	3000	2020-05-17	HUL4DZGX	0AABUD94	t	\N	64	f
230	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	4000	1000	3000	2020-05-17	06KXJTPNX	GLLEDP453	t	\N	64	f
231	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	4000	1000	3000	2020-05-17	1J9SJX9VX	B81SXZ43	t	\N	64	f
232	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	4000	2000	2000	2020-05-17	L5CVJFWD	WWQSLE43	t	\N	65	f
233	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	4000	2000	2000	2020-05-17	LSOAZMP	OPUEUI35	t	\N	65	f
234	Terranova Ranch, Inc.	Carmel	33-2	NSENFJTS1	f	4000	2000	2000	2020-05-17	QD143ATX	GKR4M843	t	\N	65	f
235	JSA Farms	Nonpareil	33-3N	NSENFJTS1	t	6000	2000	4000	2020-05-17	H3ZI9XOCQ	BHNYIEY43	t	\N	66	f
236	JSA Farms	Nonpareil	33-3N	NSENFJTS1	t	6000	2000	4000	2020-05-17	T754EUFW	E5HC0X34	t	\N	66	f
237	JSA Farms	Nonpareil	33-3N	NSENFJTS1	t	6000	2000	4000	2020-05-17	BIOLJD9W	BN9AZM4	t	\N	66	f
238	JSA Farms	Nonpareil	33-3N	NSENFJTS1	t	6000	2000	4000	2020-05-17	ON9DVBMR	DTDBVL34	t	\N	66	f
239	JSA Farms	Nonpareil	33-3N	NSENFJTS1	f	6000	2000	4000	2020-05-17	1KTU2YM8	V46BEA34	t	\N	67	f
240	JSA Farms	Nonpareil	33-3N	NSENFJTS1	f	6000	2000	4000	2020-05-17	G3BVYVL1	HFH40N32	t	\N	67	f
241	JSA Farms	Nonpareil	33-3N	NSENFJTS1	f	6000	2000	4000	2020-05-17	1FAM6KH1	1HPG8YU654	t	\N	67	f
242	JSA Farms	Nonpareil	33-3N	NSENFJTS1	f	6000	2000	4000	2020-05-17	JN7V6IIQ	1HPG8Y43	t	\N	67	f
243	JSA Farms	Nonpareil	33-3N	NSENFJTS1	t	4000	2000	2000	2020-05-17	BYKQQUVR	W6DCIZG34	t	\N	68	f
244	JSA Farms	Nonpareil	33-3N	NSENFJTS1	t	4000	1000	3000	2020-05-17	9ENC3223	XPMN3D034	t	\N	68	f
245	JSA Farms	Nonpareil	33-3N	NSENFJTS1	t	4000	1000	3000	2020-05-17	7IBGPD5E	AOLC12HO43	t	\N	68	f
246	JSA Farms	Nonpareil	33-3N	NSENFJTS1	t	4000	1000	3000	2020-05-17	N8YFOKIE	DBOY55W2	t	\N	68	f
247	JSA Farms	Nonpareil	33-3N	NSENFJTS1	t	4000	1000	3000	2020-05-17	6KZPN1T0	Y9XQ8P32	t	\N	69	f
248	JSA Farms	Nonpareil	33-3N	NSENFJTS1	t	4000	1000	3000	2020-05-17	VCXE5VEE	FX7OO6SW	t	\N	69	f
249	JSA Farms	Nonpareil	33-3N	NSENFJTS1	t	4000	1000	3000	2020-05-17	YLRW64PR	NJ4BUY53	t	\N	69	f
250	JSA Farms	Nonpareil	33-3N	NSENFJTS1	t	4000	2000	2000	2020-05-17	8BQUSB8T	OMEVZ6432	t	\N	69	f
251	JSA Farms	Nonpareil	33-3N	NSENFJTS1	f	4000	2000	2000	2020-05-17	Z2O4360I	4PXNIS43	t	\N	70	f
252	JSA Farms	Nonpareil	33-3N	NSENFJTS1	f	4000	2000	2000	2020-05-17	QY9XKQFE	88G1M832	t	\N	70	f
253	JSA Farms	Nonpareil	33-3N	NSENFJTS1	f	4000	2000	2000	2020-05-17	OC4RNF9R	Y607XF32	t	\N	70	f
254	JSA Farms	Nonpareil	33-3N	NSENFJTS1	f	6000	2000	4000	2020-05-17	8AEX6599	Q3XVLIEDE	t	\N	70	f
255	JSA Farms	Nonpareil	33-3N	NSENFJTS1	t	6000	2000	4000	2020-05-17	CXCVMIT1	0RO4UX43	t	\N	71	f
256	JSA Farms	Nonpareil	33-3N	NSENFJTS1	t	6000	2000	4000	2020-05-17	NI0HULG3	LYLCGNRE	t	\N	71	f
257	JSA Farms	Nonpareil	33-3N	NSENFJTS1	t	6000	2000	4000	2020-05-17	IK0KZ3G4	YAOQKF54	t	\N	71	f
258	JSA Farms	Nonpareil	33-3N	NSENFJTS1	t	6000	2000	4000	2020-05-17	JLZN4W45	R7MUG554	t	\N	71	f
259	JSA Farms	Nonpareil	33-3N	NSENFJTS1	f	6000	2000	4000	2020-05-17	P50II9G9	3CWXSO43	t	\N	72	f
260	JSA Farms	Nonpareil	33-3N	NSENFJTS1	f	6000	2000	4000	2020-05-17	EGFX55TL	KRROG134	t	\N	72	f
261	JSA Farms	Nonpareil	33-3N	NSENFJTS1	f	6000	2000	4000	2020-05-17	XH6O4ROJ	FD7XFSW43	t	\N	72	f
262	JSA Farms	Nonpareil	33-3N	NSENFJTS1	f	6000	2000	4000	2020-05-17	DYAAMI20	DZLUQPV43	t	\N	72	f
263	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	t	6000	2000	4000	2020-05-17	27SMLG0	S8ID6F45	t	\N	73	f
264	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	t	6000	2000	4000	2020-05-17	TTML8W3	7QXBKT54	t	\N	73	f
265	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	t	4000	2000	2000	2020-05-17	73VL4VHR	5VQQC3D5	t	\N	73	f
266	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE43	FJ18RDN3	t	\N	74	f
267	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	t	\N	74	f
268	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	1	74	f
269	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	2	74	f
270	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	\N	74	f
271	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	1	74	f
272	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	2	74	f
273	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	\N	74	f
274	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	1	74	f
275	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	2	74	f
276	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	\N	74	f
277	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	1	74	f
278	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	2	74	f
279	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	\N	74	f
280	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	1	74	f
281	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	2	74	f
282	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	\N	74	f
283	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	1	74	f
284	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	2	74	f
285	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	\N	74	f
286	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	1	74	f
287	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	2	74	f
288	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	\N	74	f
289	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	1	74	f
290	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	2	74	f
291	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	\N	74	f
292	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	1	74	f
293	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	2	74	f
294	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	\N	74	f
295	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	1	74	f
296	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	2	74	f
297	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	\N	74	f
298	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	1	74	f
299	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	2	74	f
300	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	1	74	f
301	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	2	74	f
302	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	\N	74	f
303	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	1	74	f
304	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	2	74	f
305	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	\N	74	f
306	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	1	74	f
307	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	2	74	f
308	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	\N	74	f
309	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	1	74	f
310	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	2	74	f
311	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	\N	74	f
312	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	1	74	f
313	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	2	74	f
314	Terra Linda Farms	Nonpareil	4089- CedarW	NSENFJTS1	f	4000	2000	2000	2020-05-17	RURVE483	FJ18RDN54	f	\N	74	f
\.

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
SELECT pg_catalog.setval('public."LOAD_INFO_id_seq"', 268, false);
SELECT pg_catalog.setval('public."USER_id_seq"', 4, false);
