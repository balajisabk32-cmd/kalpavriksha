CREATE TABLE "video_pop_answers" (
	"user_id" uuid NOT NULL,
	"question_id" integer NOT NULL,
	"selected_key" text NOT NULL,
	"right" boolean NOT NULL,
	"answered_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "video_pop_answers_user_id_question_id_pk" PRIMARY KEY("user_id","question_id")
);
--> statement-breakpoint
CREATE TABLE "video_pop_questions" (
	"id" serial PRIMARY KEY NOT NULL,
	"video_id" integer NOT NULL,
	"chapter_id" text NOT NULL,
	"at_seconds" integer NOT NULL,
	"question" text NOT NULL,
	"options" jsonb NOT NULL,
	"answer" text NOT NULL,
	"explanation" text DEFAULT '' NOT NULL,
	"source_set_id" integer,
	"source_item" smallint,
	"created_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "video_pop_questions_at_seconds" CHECK ("video_pop_questions"."at_seconds" >= 0)
);
--> statement-breakpoint
ALTER TABLE "video_pop_answers" ADD CONSTRAINT "video_pop_answers_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "video_pop_answers" ADD CONSTRAINT "video_pop_answers_question_id_video_pop_questions_id_fk" FOREIGN KEY ("question_id") REFERENCES "public"."video_pop_questions"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "video_pop_questions" ADD CONSTRAINT "video_pop_questions_video_id_videos_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."videos"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "video_pop_questions" ADD CONSTRAINT "video_pop_questions_source_set_id_practice_sets_id_fk" FOREIGN KEY ("source_set_id") REFERENCES "public"."practice_sets"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "video_pop_questions" ADD CONSTRAINT "video_pop_questions_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "video_pop_answers_question_idx" ON "video_pop_answers" USING btree ("question_id");--> statement-breakpoint
CREATE INDEX "video_pop_questions_video_idx" ON "video_pop_questions" USING btree ("video_id","at_seconds");--> statement-breakpoint
CREATE INDEX "video_pop_questions_chapter_idx" ON "video_pop_questions" USING btree ("chapter_id");