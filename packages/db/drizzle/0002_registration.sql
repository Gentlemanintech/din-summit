ALTER TABLE "participant_request" ADD COLUMN "reference" text;--> statement-breakpoint
ALTER TABLE "participant_request" ADD COLUMN "answers" jsonb DEFAULT '{}'::jsonb NOT NULL;--> statement-breakpoint
ALTER TABLE "participant_request" ADD COLUMN "security" jsonb;--> statement-breakpoint
ALTER TABLE "participant_request" ADD COLUMN "link_hash" text;--> statement-breakpoint
ALTER TABLE "participant_request" ADD COLUMN "pass_hash" text;--> statement-breakpoint
ALTER TABLE "participant_request" ADD COLUMN "invited_at" timestamp;--> statement-breakpoint
ALTER TABLE "participant_request" ADD COLUMN "confirm_by" timestamp;--> statement-breakpoint
ALTER TABLE "participant_request" ADD COLUMN "confirmed_at" timestamp;--> statement-breakpoint
ALTER TABLE "participant_request" ADD COLUMN "reminder7_at" timestamp;--> statement-breakpoint
ALTER TABLE "participant_request" ADD COLUMN "reminder1_at" timestamp;--> statement-breakpoint
ALTER TABLE "participant_request" ADD COLUMN "checked_in_at" timestamp;--> statement-breakpoint
ALTER TABLE "participant_request" ADD COLUMN "checked_in_by" text;--> statement-breakpoint
ALTER TABLE "participant_request" ADD COLUMN "erased_at" timestamp;--> statement-breakpoint
ALTER TABLE "participant_request" ADD CONSTRAINT "participant_request_reference_unique" UNIQUE("reference");--> statement-breakpoint
ALTER TABLE "participant_request" ADD CONSTRAINT "participant_request_link_hash_unique" UNIQUE("link_hash");--> statement-breakpoint
ALTER TABLE "participant_request" ADD CONSTRAINT "participant_request_pass_hash_unique" UNIQUE("pass_hash");