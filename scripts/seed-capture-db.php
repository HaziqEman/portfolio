<?php

declare(strict_types=1);

use App\Models\Admin;
use App\Models\Attachment;
use App\Models\Attendance;
use App\Models\Conversation;
use App\Models\Feedback;
use App\Models\Lecturer;
use App\Models\Logbook;
use App\Models\Message;
use App\Models\Student;
use App\Models\Supervisor;
use App\Models\Todo;
use App\Models\University;
use Carbon\Carbon;
use Illuminate\Contracts\Console\Kernel;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Schema;

$repoRoot = dirname(__DIR__, 2);
require $repoRoot.'/vendor/autoload.php';
$app = require $repoRoot.'/bootstrap/app.php';
$app->make(Kernel::class)->bootstrap();

if (config('database.default') !== 'sqlite') {
    fwrite(STDERR, "Refusing to seed non-SQLite database!\n");
    exit(1);
}

$passwordHash = Hash::make('CaptureDemo2026!');
$tz = Attendance::TIMEZONE;
$today = Carbon::today($tz);
$week11Start = $today->copy()->startOfWeek(Carbon::MONDAY);
$internshipStart = $week11Start->copy()->subWeeks(10);

DB::transaction(function () use ($passwordHash, $tz, $today, $week11Start, $internshipStart): void {
    Model::withoutEvents(function () use ($passwordHash, $tz, $today, $week11Start, $internshipStart): void {
        // Verified universities (with real UiTM logo)
        $uitm = University::create([
            'name' => 'University Teknologi MARA (UITM)',
            'logo_url' => '/uploads/portfolio-demo/uitm-logo.png',
            'is_verified' => true,
        ]);
        University::create([
            'name' => 'Universiti Malaya (UM)',
            'logo_url' => null,
            'is_verified' => true,
        ]);
        University::create([
            'name' => 'Universiti Teknologi Malaysia (UTM)',
            'logo_url' => null,
            'is_verified' => true,
        ]);

        // Accounts
        Admin::create([
            'name' => 'System Administrator',
            'email' => 'admin@catat.demo',
            'password' => $passwordHash,
        ]);

        $lecturer = Lecturer::create([
            'name' => 'Dr. Aina Rahman',
            'email' => 'dr.aina@uitm.demo',
            'password' => $passwordHash,
            'faculty' => 'Faculty of Computer and Mathematical Sciences',
        ]);

        $supervisor = Supervisor::create([
            'name' => 'Encik Farid Hakim',
            'email' => 'encik.farid@northstar.demo',
            'password' => $passwordHash,
            'company_name' => 'Northstar Digital Sdn Bhd',
            'position' => 'Engineering Lead',
            'phone' => '+60120001001',
            'must_change_password' => false,
        ]);

        // Primary Student: Haziq Aiman
        $haziqAttrs = [
            'lecturer_id' => $lecturer->getKey(),
            'supervisor_id' => $supervisor->getKey(),
            'university_id' => $uitm->getKey(),
            'matric_no' => '2024618294',
            'name' => 'Haziq Aiman',
            'email' => 'haziq@uitm.demo',
            'password' => $passwordHash,
            'phone_no' => '+60110002001',
            'course' => 'Bachelor of Computer Science (Hons.) Netcentric Computing',
            'company_name' => 'Northstar Digital Sdn Bhd',
            'organization_address' => 'Plaza Sentral, Kuala Lumpur',
            'department' => 'Platform Engineering',
            'internship_role' => 'Software Engineering Intern',
            'internship_start' => $internshipStart->toDateString(),
            'internship_weeks' => 14,
            'working_days' => '1,2,3,4,5',
            'working_schedule' => 'Monday to Friday',
            'profile_photo_path' => 'uploads/portfolio-demo/avatar-haziq.jpg',
        ];
        $haziq = Student::create($haziqAttrs);

        // Peer students for rich Lecturer/Supervisor cohort views
        $nadia = Student::create([
            'lecturer_id' => $lecturer->getKey(),
            'supervisor_id' => $supervisor->getKey(),
            'university_id' => $uitm->getKey(),
            'matric_no' => '2024618305',
            'name' => 'Nadia Wong',
            'email' => 'nadia@uitm.demo',
            'password' => $passwordHash,
            'phone_no' => '+60110002002',
            'course' => 'Bachelor of Computer Science (Hons.) Netcentric Computing',
            'company_name' => 'Northstar Digital Sdn Bhd',
            'organization_address' => 'Plaza Sentral, Kuala Lumpur',
            'department' => 'Product Design',
            'internship_role' => 'UI Engineering Intern',
            'internship_start' => $internshipStart->toDateString(),
            'internship_weeks' => 14,
            'working_days' => '1,2,3,4,5',
            'working_schedule' => 'Monday to Friday',
        ]);

        $harith = Student::create([
            'lecturer_id' => $lecturer->getKey(),
            'supervisor_id' => $supervisor->getKey(),
            'university_id' => $uitm->getKey(),
            'matric_no' => '2024618312',
            'name' => 'Harith Zainal',
            'email' => 'harith@uitm.demo',
            'password' => $passwordHash,
            'phone_no' => '+60110002003',
            'course' => 'Bachelor of Computer Science (Hons.) Netcentric Computing',
            'company_name' => 'Northstar Digital Sdn Bhd',
            'organization_address' => 'Plaza Sentral, Kuala Lumpur',
            'department' => 'QA Automation',
            'internship_role' => 'QA Automation Intern',
            'internship_start' => $internshipStart->toDateString(),
            'internship_weeks' => 14,
            'working_days' => '1,2,3,4,5',
            'working_schedule' => 'Monday to Friday',
        ]);

        // Attendance: past 10 weekdays + today clocked in
        $cursor = $today->copy()->subDays(16);
        $count = 0;
        while ($cursor->lt($today) && $count < 10) {
            if ($cursor->isWeekday()) {
                Attendance::create([
                    'student_id' => $haziq->getKey(),
                    'attendance_date' => $cursor->toDateString(),
                    'check_in' => $cursor->copy()->setTime(8, 54)->utc()->toDateTimeString(),
                    'check_out' => $cursor->copy()->setTime(17, 36)->utc()->toDateTimeString(),
                    'status' => Attendance::STATUS_PRESENT,
                    'work_mode' => 'Workplace',
                    'location_status' => 'shared',
                    'location_name' => 'Plaza Sentral, Kuala Lumpur',
                ]);
                $count++;
            }
            $cursor->addDay();
        }
        Attendance::create([
            'student_id' => $haziq->getKey(),
            'attendance_date' => $today->toDateString(),
            'check_in' => $today->copy()->setTime(8, 58)->utc()->toDateTimeString(),
            'status' => Attendance::STATUS_PRESENT,
            'work_mode' => 'Workplace',
            'location_status' => 'shared',
            'location_name' => 'Plaza Sentral, Kuala Lumpur',
        ]);

        // Week 10 validated logbooks for Haziq
        $w10Start = $week11Start->copy()->subWeek();
        $w10Titles = [
            'Audited API Auth Middleware & Token Expiry',
            'Designed Mobile Sync Queue Schema in Neon',
            'Built Automated PDF Cover Layout Tests',
            'Refactored Notification Web Push Payload',
            'Completed Sprint 10 Retrospective & Benchmarks',
        ];
        foreach ($w10Titles as $i => $title) {
            $d = $w10Start->copy()->addDays($i);
            $log = Logbook::create([
                'student_id' => $haziq->getKey(),
                'week_no' => 10,
                'summary_title' => $title,
                'description' => "1. Completed {$title} as scheduled in Sprint 10.\n2. Verified regression coverage across mobile and web endpoints.\n3. Reviewed results with Encik Farid Hakim.",
                'activity_date' => $d->toDateString(),
                'status' => Logbook::STATUS_APPROVED,
                'supervisor_status' => Logbook::SUPERVISOR_STATUS_VALIDATED,
            ]);
            Feedback::create([
                'logbook_id' => $log->getKey(),
                'supervisor_id' => $supervisor->getKey(),
                'comment' => 'Clear progress and well-documented verification.',
                'feedback_date' => $d->toDateString(),
            ]);
        }

        // Week 11 entries for Haziq with real photos
        $d1 = $week11Start->copy();
        $d2 = $today->copy();
        $log1 = Logbook::create([
            'student_id' => $haziq->getKey(),
            'week_no' => 11,
            'summary_title' => 'Built REST API Health & Latency Dashboard',
            'description' => "1. Configured endpoint metrics for mobile sync routes.\n2. Reduced P95 chat polling latency from 420ms to 135ms.\n3. Verified benchmark charts with Encik Farid Hakim.",
            'activity_date' => $d1->toDateString(),
            'status' => Logbook::STATUS_APPROVED,
            'supervisor_status' => Logbook::SUPERVISOR_STATUS_VALIDATED,
        ]);
        Attachment::create([
            'logbook_id' => $log1->getKey(),
            'file_name' => 'work-coding.jpg',
            'file_path' => 'uploads/portfolio-demo/work-coding.jpg',
            'upload_date' => $d1->toDateString(),
        ]);
        Feedback::create([
            'logbook_id' => $log1->getKey(),
            'supervisor_id' => $supervisor->getKey(),
            'comment' => 'Great latency drop — approved for Week 11 report.',
            'feedback_date' => $d1->toDateString(),
        ]);

        $log2 = Logbook::create([
            'student_id' => $haziq->getKey(),
            'week_no' => 11,
            'summary_title' => 'Implemented OAuth2 Token Refresh & Mobile Sync',
            'description' => "1. Implemented OAuth2 refresh-token rotation across Laravel Sanctum API endpoints.\n2. Verified Flutter background sync recovery on flaky connections.\n3. Reviewed sprint deliverables during morning whiteboard standup.",
            'activity_date' => $d2->toDateString(),
            'status' => Logbook::STATUS_PENDING,
            'supervisor_status' => Logbook::SUPERVISOR_STATUS_PENDING,
        ]);
        Attachment::create([
            'logbook_id' => $log2->getKey(),
            'file_name' => 'work-standup.jpg',
            'file_path' => 'uploads/portfolio-demo/work-standup.jpg',
            'upload_date' => $d2->toDateString(),
        ]);

        // Peer entries for Supervisor Review Queue
        Logbook::create([
            'student_id' => $nadia->getKey(),
            'week_no' => 11,
            'summary_title' => 'Designed Compact Logbook Cards & Mobile Nav',
            'description' => 'Updated mobile pill navigation layout and card spacing across responsive breakpoints.',
            'activity_date' => $d1->toDateString(),
            'status' => Logbook::STATUS_PENDING,
            'supervisor_status' => Logbook::SUPERVISOR_STATUS_PENDING,
        ]);
        Logbook::create([
            'student_id' => $harith->getKey(),
            'week_no' => 11,
            'summary_title' => 'Automated PDF Export Regression Checks',
            'description' => 'Added Playwright checks for Appendix A cover metadata and supervisor verification states.',
            'activity_date' => $d1->toDateString(),
            'status' => Logbook::STATUS_PENDING,
            'supervisor_status' => Logbook::SUPERVISOR_STATUS_PENDING,
        ]);

        // Week submissions so Supervisor Review Queue shows real actionable items
        if (Schema::hasTable('week_submissions')) {
            DB::table('week_submissions')->insert([
                [
                    'student_id' => $haziq->getKey(),
                    'week_no' => 10,
                    'sent_at' => $w10Start->copy()->addDays(5)->utc()->toDateTimeString(),
                    'reviewed_at' => $w10Start->copy()->addDays(6)->utc()->toDateTimeString(),
                    'created_at' => Carbon::now($tz)->toDateTimeString(),
                    'updated_at' => Carbon::now($tz)->toDateTimeString(),
                ],
                [
                    'student_id' => $haziq->getKey(),
                    'week_no' => 11,
                    'sent_at' => $today->copy()->subHour()->utc()->toDateTimeString(),
                    'reviewed_at' => null,
                    'created_at' => Carbon::now($tz)->toDateTimeString(),
                    'updated_at' => Carbon::now($tz)->toDateTimeString(),
                ],
                [
                    'student_id' => $nadia->getKey(),
                    'week_no' => 11,
                    'sent_at' => $today->copy()->subDays(2)->utc()->toDateTimeString(),
                    'reviewed_at' => null,
                    'created_at' => Carbon::now($tz)->toDateTimeString(),
                    'updated_at' => Carbon::now($tz)->toDateTimeString(),
                ],
                [
                    'student_id' => $harith->getKey(),
                    'week_no' => 11,
                    'sent_at' => $today->copy()->subDays(4)->utc()->toDateTimeString(),
                    'reviewed_at' => null,
                    'created_at' => Carbon::now($tz)->toDateTimeString(),
                    'updated_at' => Carbon::now($tz)->toDateTimeString(),
                ],
            ]);
        }

        // Tasks (Todos)
        Todo::create([
            'student_id' => $haziq->getKey(),
            'supervisor_id' => $supervisor->getKey(),
            'title' => 'Submit Week 11 API documentation',
            'due_date' => $today->copy()->addDays(2)->toDateString(),
            'is_done' => false,
        ]);
        Todo::create([
            'student_id' => $haziq->getKey(),
            'title' => 'Review OAuth2 token rotation PR',
            'due_date' => $today->copy()->addDays(1)->toDateString(),
            'is_done' => false,
        ]);

        // Optional calendar daily note if table exists
        if (Schema::hasTable('calendar_daily_notes')) {
            DB::table('calendar_daily_notes')->insert([
                'student_id' => $haziq->getKey(),
                'note_date' => $today->toDateString(),
                'body' => 'Sprint sync & REST API latency review with Encik Farid.',
                'created_at' => Carbon::now($tz)->toDateTimeString(),
                'updated_at' => Carbon::now($tz)->toDateTimeString(),
            ]);
        } elseif (Schema::hasTable('daily_notes')) {
            $cols = Schema::getColumnListing('daily_notes');
            $row = [
                'student_id' => $haziq->getKey(),
                'body' => 'Sprint sync & REST API latency review with Encik Farid.',
            ];
            if (in_array('note_date', $cols, true)) {
                $row['note_date'] = $today->toDateString();
            } elseif (in_array('date', $cols, true)) {
                $row['date'] = $today->toDateString();
            }
            if (in_array('created_at', $cols, true)) {
                $row['created_at'] = Carbon::now($tz)->toDateTimeString();
                $row['updated_at'] = Carbon::now($tz)->toDateTimeString();
            }
            DB::table('daily_notes')->insert($row);
        }

        // Conversations & Messages (Student <-> Dr. Aina Rahman)
        $lecConv = Conversation::create([
            'student_id' => $haziq->getKey(),
            'lecturer_id' => $lecturer->getKey(),
        ]);
        $t1 = Carbon::now($tz)->subHours(3);
        Message::create([
            'conversation_id' => $lecConv->getKey(),
            'sender_type' => Student::class,
            'sender_id' => $haziq->getKey(),
            'message' => 'Hi Dr. Aina, P95 latency is down to 135ms and Week 11 entries are ready for review.',
            'read_at' => $t1->copy()->addMinutes(2)->toDateTimeString(),
            'created_at' => $t1->toDateTimeString(),
            'updated_at' => $t1->toDateTimeString(),
        ]);
        Message::create([
            'conversation_id' => $lecConv->getKey(),
            'sender_type' => Lecturer::class,
            'sender_id' => $lecturer->getKey(),
            'message' => 'Great work Haziq! Please include the latency benchmark chart in your Appendix A PDF export.',
            'read_at' => $t1->copy()->addMinutes(8)->toDateTimeString(),
            'created_at' => $t1->copy()->addMinutes(6)->toDateTimeString(),
            'updated_at' => $t1->copy()->addMinutes(6)->toDateTimeString(),
        ]);
        Message::create([
            'conversation_id' => $lecConv->getKey(),
            'sender_type' => Student::class,
            'sender_id' => $haziq->getKey(),
            'message' => 'Attached the workstation photo and exported Appendix A for Encik Farid to verify.',
            'created_at' => $t1->copy()->addMinutes(12)->toDateTimeString(),
            'updated_at' => $t1->copy()->addMinutes(12)->toDateTimeString(),
        ]);

        // Also seed supervisor conversation so Messages list has both contacts
        $svConv = Conversation::create([
            'student_id' => $haziq->getKey(),
            'supervisor_id' => $supervisor->getKey(),
        ]);
        Message::create([
            'conversation_id' => $svConv->getKey(),
            'sender_type' => Supervisor::class,
            'sender_id' => $supervisor->getKey(),
            'message' => 'Week 11 Day 1 verified. Let us review the OAuth2 PR after standup.',
            'created_at' => $t1->copy()->subHour()->toDateTimeString(),
            'updated_at' => $t1->copy()->subHour()->toDateTimeString(),
        ]);
    });
});

echo "Seeded clean portfolio capture database successfully.\n";
