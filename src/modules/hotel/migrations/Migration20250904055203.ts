import { Migration } from '@mikro-orm/migrations';

export class Migration20250904055203 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table if not exists "hotel" ("id" text not null, "name" text not null, "location" text null, "rooms" integer not null default 1, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "hotel_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_hotel_deleted_at" ON "hotel" (deleted_at) WHERE deleted_at IS NULL;`);

    this.addSql(`create table if not exists "booking" ("id" text not null, "hotel_id" text not null, "guest_name" text not null, "email" text null, "check_in" timestamptz not null, "check_out" timestamptz not null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "booking_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_booking_hotel_id" ON "booking" (hotel_id) WHERE deleted_at IS NULL;`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_booking_deleted_at" ON "booking" (deleted_at) WHERE deleted_at IS NULL;`);

    this.addSql(`alter table if exists "booking" add constraint "booking_hotel_id_foreign" foreign key ("hotel_id") references "hotel" ("id") on update cascade;`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table if exists "booking" drop constraint if exists "booking_hotel_id_foreign";`);

    this.addSql(`drop table if exists "hotel" cascade;`);

    this.addSql(`drop table if exists "booking" cascade;`);
  }

}
