/**
 * BES Dashboard - Bangkok Emergency Service
 * Mission Management Dashboard
 */

// ─── Sample Data (Mock) ─────────────────────────────────────────────────────
const missions = [
    {
        id: 1,
        datetime: '2026-07-24T10:38:00',
        type: 'IFT-IN',
        mission_type: 'Fixed Wing',
        mission_code: 'IN-20260724-BUD-001',
        mission_sub: 'IFT-N',
        patient_name: 'ทดสอบ ทดสอบ',
        incident: 'HN-650001 / สมชาย วงศ์สกุล',
        diagnosis: '',
        origin: 'bnrt',
        destination: 'bho',
        status: 'On Request',
        start_datetime: '2026-07-24T10:38:00',
        end_datetime: '',
        physician: 'นพ.วิทยา ใจเย็น',
        nurse: 'พว.นิตยา รักษ์พยาบาล',
        payor: 'AXA'
    },
    {
        id: 2,
        datetime: '2026-07-23T17:52:00',
        type: 'OTHER',
        mission_type: 'Ground ambulance',
        mission_code: 'IN-20260723-BES-001',
        mission_sub: 'OTI-09',
        patient_name: '',
        incident: 'HN-670234 / อัญชลี สมศรีนิจ',
        diagnosis: 'Acute MI (STEMI)',
        origin: 'Chakapruek Sukasin Khlong 2 Village',
        destination: 'The Westin Philadelphia',
        status: 'In Progress',
        sub_status: 'MCD Consult',
        start_datetime: '2026-07-23T17:52:00',
        end_datetime: '',
        physician: 'นพ.ประเสริฐ กล้าหาญ',
        nurse: 'พว.กัลยา วิชัย',
        payor: 'AIA'
    },
    {
        id: 3,
        datetime: '2026-07-23T17:38:00',
        type: 'IFT-IN',
        mission_type: 'Fixed Wing',
        mission_code: 'IN-20260723-BSH-005',
        mission_sub: 'IFT-N',
        patient_name: '',
        incident: 'HN-650023 / วรรณา สุขสมบูรณ์',
        diagnosis: 'Stroke (Ischemic)',
        origin: 'brsn',
        destination: 'bho',
        status: 'On Request',
        start_datetime: '2026-07-23T17:38:00',
        end_datetime: '',
        physician: 'นพ.ธนพล ศิริมงคล',
        nurse: 'พว.สุภาพร ใจดี',
        payor: 'AIA'
    },
    {
        id: 4,
        datetime: '2026-07-23T11:16:00',
        type: 'IFT-IN',
        mission_type: 'Fixed Wing',
        mission_code: 'IN-20260723-BSH-001',
        mission_sub: 'IFT-N',
        patient_name: '',
        incident: 'HN-640187 / ธีรชัย พงษ์พิพัฒน์',
        diagnosis: 'Pneumothorax',
        origin: '',
        destination: '',
        status: 'In Progress',
        sub_status: 'Financial Process',
        start_datetime: '2026-07-23T11:16:00',
        end_datetime: '',
        physician: 'นพ.วิทยา ใจเย็น',
        nurse: 'พว.กัลยา วิชัย',
        payor: 'AXA'
    },
    {
        id: 5,
        datetime: '2026-07-22T09:21:00',
        type: 'IFT-IN',
        mission_type: 'Fixed Wing',
        mission_code: 'IN-20260723-BES-002',
        mission_sub: 'IFT-N',
        patient_name: '',
        incident: 'HN-660045 / พิมพ์ใจ ศรีสวัสดิ์',
        diagnosis: '',
        origin: 'bnrt',
        destination: 'bho',
        status: 'Missed',
        start_datetime: '2026-07-22T09:21:00',
        end_datetime: '',
        physician: 'นพ.ประเสริฐ กล้าหาญ',
        nurse: 'พว.กัลยา วิชัย',
        payor: 'AIA'
    },
    {
        id: 6,
        datetime: '2026-07-22T07:02:00',
        type: 'IFT-IN',
        mission_type: 'Fixed Wing',
        mission_code: 'IN-20260723-BES-001',
        mission_sub: 'IFT-7N',
        patient_name: '',
        incident: 'HN-680112 / อภินันท์ ปรีดาภาวะดี',
        diagnosis: 'Spinal cord injury C5-C6',
        origin: 'brsn',
        destination: 'bho',
        status: 'In Progress',
        sub_status: 'Referral Planning',
        start_datetime: '2026-07-22T07:02:00',
        end_datetime: '',
        physician: 'นพ.ประเสริฐ กล้าหาญ',
        nurse: 'พว.นิตยา รักษ์พยาบาล',
        payor: 'AIA'
    },
    {
        id: 7,
        datetime: '2026-07-21T22:27:00',
        type: 'IFT-IN',
        mission_type: 'Fixed Wing',
        mission_code: 'IN-20260722-BES-001',
        mission_sub: 'IFT-N',
        patient_name: '',
        incident: 'HN-630298 / อนุชา เกษมสุข',
        diagnosis: '',
        origin: '',
        destination: '',
        status: 'In Progress',
        sub_status: 'Transport Request',
        start_datetime: '2026-07-21T22:27:00',
        end_datetime: '',
        physician: 'พญ.มาลี สุขภาพดี',
        nurse: 'พว.กัลยา วิชัย',
        payor: 'BDMS Insurance'
    },
    {
        id: 8,
        datetime: '2026-07-21T22:25:00',
        type: 'IFT-IN',
        mission_type: 'Fixed Wing',
        mission_code: 'IN-20260721-BES-004',
        mission_sub: 'IFT-N',
        patient_name: '',
        incident: 'HN-670112 / กัญญา ธรรมรัตน์',
        diagnosis: '',
        origin: '',
        destination: '',
        status: 'On Mission',
        sub_status: 'BDMS Response',
        start_datetime: '2026-07-21T22:25:00',
        end_datetime: '',
        physician: 'นพ.สมชาย รักษาดี',
        nurse: 'พว.จิราภรณ์ เมตตา',
        payor: 'AIA'
    },
    {
        id: 9,
        datetime: '2026-07-21T15:08:00',
        type: 'IFT-IN',
        mission_type: 'Fixed Wing',
        mission_code: 'IN-20260721-BES-001',
        mission_sub: 'IFT-N',
        patient_name: '',
        incident: 'HN-660089 / สถิร กิตกรณ์',
        diagnosis: 'Severe TBI (GCS 7)',
        origin: 'brsn',
        destination: 'bho',
        status: 'In Progress',
        sub_status: 'MCD Consult',
        start_datetime: '2026-07-21T15:08:00',
        end_datetime: '',
        physician: 'นพ.วิทยา ใจเย็น',
        nurse: 'พว.จิราภรณ์ เมตตา',
        payor: 'BDMS Insurance'
    },
    {
        id: 10,
        datetime: '2026-07-20T05:31:00',
        type: 'IFT-OUT',
        mission_type: 'Fixed Wing',
        mission_code: 'OUT-20260720-BES-001',
        mission_sub: 'IFT-OUT',
        patient_name: '',
        incident: 'HN-690045 / ณัฐพงษ์ ไม้สัก',
        diagnosis: 'Pulmonary embolism',
        origin: '',
        destination: 'bksy',
        status: 'In Progress',
        sub_status: 'Financial Process',
        start_datetime: '2026-07-20T05:31:00',
        end_datetime: '',
        physician: 'พญ.มาลี สุขภาพดี',
        nurse: 'พว.จิราภรณ์ เมตตา',
        payor: 'Allianz'
    },
    {
        id: 11,
        datetime: '2026-07-19T16:05:00',
        type: 'IFT-IN',
        mission_type: 'Fixed Wing',
        mission_code: 'IN-20260719-BES-001',
        mission_sub: 'IFT-N',
        patient_name: '',
        incident: 'HN-670234 / อัญชลี สมศรีนิจ',
        diagnosis: 'Acute MI (STEMI)',
        origin: '',
        destination: '',
        status: 'In Progress',
        sub_status: 'Referral Planning',
        start_datetime: '2026-07-19T16:05:00',
        end_datetime: '',
        physician: 'พญ.มาลี สุขภาพดี',
        nurse: 'พว.สุภาพร ใจดี',
        payor: 'Self-pay'
    },
    {
        id: 12,
        datetime: '2026-07-18T17:10:00',
        type: 'IFT-IN',
        mission_type: 'Fixed Wing',
        mission_code: 'IN-20260716-BES-003',
        mission_sub: 'IFT-N',
        patient_name: '',
        incident: 'HN-670234 / อัญชลี สมศรีนิจ',
        diagnosis: 'Acute MI (STEMI)',
        origin: 'brsn',
        destination: 'bho',
        status: 'In Progress',
        sub_status: 'Transport Request',
        start_datetime: '2026-07-18T17:10:00',
        end_datetime: '',
        physician: 'นพ.วิทยา ใจเย็น',
        nurse: 'พว.สุภาพร ใจดี',
        payor: 'BDMS Insurance'
    },
    {
        id: 13,
        datetime: '2026-07-16T18:40:00',
        type: 'IFT-IN',
        mission_type: 'Fixed Wing',
        mission_code: 'IN-20260716-BES-001',
        mission_sub: 'IFT-N',
        patient_name: '',
        incident: 'HN-650789 / สุรศักดิ์ อารีย์',
        diagnosis: 'Multiple fractures (MVA)',
        origin: 'brsn',
        destination: '',
        status: 'In Progress',
        sub_status: 'MCD Consult',
        start_datetime: '2026-07-16T18:40:00',
        end_datetime: '',
        physician: 'นพ.วิทยา ใจเย็น',
        nurse: 'พว.อรุณี แสงทอง',
        payor: 'AIA'
    },
    {
        id: 14,
        datetime: '2026-07-16T17:38:00',
        type: 'IFT-IN',
        mission_type: 'Ground ambulance',
        mission_code: 'IN-20260714-BES-003',
        mission_sub: '',
        patient_name: '',
        incident: 'HN-640456 / นภาพร วิไลลักษณ์',
        diagnosis: '',
        origin: '',
        destination: '',
        status: 'In Progress',
        sub_status: 'Financial Process',
        start_datetime: '2026-07-16T17:38:00',
        end_datetime: '',
        physician: 'นพ.ธนพล ศิริมงคล',
        nurse: 'พว.อรุณี แสงทอง',
        payor: 'AXA'
    },
    {
        id: 15,
        datetime: '2026-07-28T08:15:00',
        type: 'IFT-IN',
        mission_type: 'Fixed Wing',
        mission_code: 'IN-20260728-BES-001',
        mission_sub: 'IFT-N',
        patient_name: '',
        incident: 'HN-700156 / สมชาย ใจดี',
        diagnosis: 'ARDS post COVID',
        origin: 'bkk',
        destination: 'cnx',
        status: 'On Mission',
        sub_status: 'BDMS Transport',
        start_datetime: '2026-07-28T08:15:00',
        end_datetime: '',
        physician: 'พญ.มาลี สุขภาพดี',
        nurse: 'พว.นิตยา รักษ์พยาบาล',
        payor: 'Bupa'
    },
    {
        id: 16,
        datetime: '2026-07-28T07:45:00',
        type: 'IFT-IN',
        mission_type: 'Fixed Wing',
        mission_code: 'IN-20260728-BES-002',
        mission_sub: 'IFT-N',
        patient_name: '',
        incident: 'HN-660321 / วิชัย ศรีสุข',
        diagnosis: 'Aortic dissection Type A',
        origin: 'bnrt',
        destination: 'bho',
        status: 'On Mission',
        sub_status: 'NON-BDMS Transport',
        start_datetime: '2026-07-28T07:45:00',
        end_datetime: '',
        physician: 'พญ.มาลี สุขภาพดี',
        nurse: 'พว.สุภาพร ใจดี',
        payor: 'BDMS Insurance'
    },
    {
        id: 17,
        datetime: '2026-07-28T06:30:00',
        type: 'IFT-IN',
        mission_type: 'Fixed Wing',
        mission_code: 'IN-20260728-BES-003',
        mission_sub: 'IFT-N',
        patient_name: '',
        incident: 'HN-690321 / มานี ดีใจ',
        diagnosis: 'Septic shock',
        origin: 'bkk',
        destination: 'hdy',
        status: 'On Mission',
        sub_status: 'BDMS Response',
        start_datetime: '2026-07-28T06:30:00',
        end_datetime: '',
        physician: 'พญ.มาลี สุขภาพดี',
        nurse: 'พว.นิตยา รักษ์พยาบาล',
        payor: 'Cigna'
    },
    {
        id: 18,
        datetime: '2026-07-28T05:00:00',
        type: 'OTHER',
        mission_type: 'Ground ambulance',
        mission_code: 'IN-20260728-GRD-001',
        mission_sub: 'GRD',
        patient_name: '',
        incident: 'HN-670055 / ปิยะ รักสงบ',
        diagnosis: 'Acute appendicitis',
        origin: 'bkk',
        destination: 'nbi',
        status: 'On Mission',
        sub_status: 'BDMS Transport',
        start_datetime: '2026-07-28T05:00:00',
        end_datetime: '',
        physician: 'นพ.ธนพล ศิริมงคล',
        nurse: 'พว.นิตยา รักษ์พยาบาล',
        payor: 'Self-pay'
    },
    // ─── Rotor Wing Missions ────────────────────────────────────────────────
    {
        id: 19,
        datetime: '2026-07-28T09:30:00',
        type: 'IFT-IN',
        mission_type: 'Rotor Wing',
        mission_code: 'IN-20260728-RW-001',
        mission_sub: 'HEMS',
        patient_name: 'นายสมศักดิ์ วงศ์ดี',
        incident: 'HN-710023 / สมศักดิ์ วงศ์ดี',
        diagnosis: 'Decompression sickness',
        origin: 'เกาะสมุย',
        destination: 'bkk (ศิริราช)',
        status: 'On Mission',
        sub_status: 'BDMS Response',
        start_datetime: '2026-07-28T09:30:00',
        end_datetime: '',
        physician: 'พญ.มาลี สุขภาพดี',
        nurse: 'พว.กัลยา วิชัย',
        payor: 'BDMS Insurance'
    },
    {
        id: 20,
        datetime: '2026-07-27T14:15:00',
        type: 'IFT-IN',
        mission_type: 'Rotor Wing',
        mission_code: 'IN-20260727-RW-001',
        mission_sub: 'HEMS',
        patient_name: 'นางมาลี สุขใจ',
        incident: 'HN-680467 / มาลี สุขใจ',
        diagnosis: 'Ruptured AAA',
        origin: 'หัวหิน',
        destination: 'bkk (รามาธิบดี)',
        status: 'Completed',
        start_datetime: '2026-07-27T14:15:00',
        end_datetime: '2026-07-27T17:15:00',
        physician: 'นพ.ธนพล ศิริมงคล',
        nurse: 'พว.อรุณี แสงทอง',
        payor: 'Self-pay'
    },
    {
        id: 21,
        datetime: '2026-07-27T08:00:00',
        type: 'IFT-OUT',
        mission_type: 'Rotor Wing',
        mission_code: 'OUT-20260727-RW-001',
        mission_sub: 'HEMS',
        patient_name: '',
        incident: 'HN-700089 / วิทยา กล้าหาญ',
        diagnosis: 'Hemorrhagic stroke',
        origin: 'bkk',
        destination: 'ระยอง',
        status: 'In Progress',
        sub_status: 'Transport Request',
        start_datetime: '2026-07-27T08:00:00',
        end_datetime: '',
        physician: 'พญ.มาลี สุขภาพดี',
        nurse: 'พว.สุภาพร ใจดี',
        payor: 'AXA'
    },
    {
        id: 22,
        datetime: '2026-07-26T16:45:00',
        type: 'IFT-IN',
        mission_type: 'Rotor Wing',
        mission_code: 'IN-20260726-RW-001',
        mission_sub: 'HEMS',
        patient_name: 'นายประเสริฐ ชัยชนะ',
        incident: 'HN-650199 / ประเสริฐ ชัยชนะ',
        diagnosis: 'Cardiac arrest (ROSC)',
        origin: 'ชลบุรี',
        destination: 'bkk (จุฬาฯ)',
        status: 'On Request',
        start_datetime: '2026-07-26T16:45:00',
        end_datetime: '',
        physician: 'นพ.ธนพล ศิริมงคล',
        nurse: 'พว.จิราภรณ์ เมตตา',
        payor: 'Self-pay'
    },
    // ─── Medical Escort Missions ────────────────────────────────────────────
    {
        id: 23,
        datetime: '2026-07-28T11:00:00',
        type: 'IFT-OUT',
        mission_type: 'Medical escort',
        mission_code: 'OUT-20260728-ME-001',
        mission_sub: 'ME-COM',
        patient_name: 'Mr. James Wilson',
        incident: 'HN-720001 / James Wilson',
        diagnosis: 'Cervical spine fracture C2',
        origin: 'bkk (BNH Hospital)',
        destination: 'London Heathrow',
        status: 'In Progress',
        sub_status: 'Referral Planning',
        start_datetime: '2026-07-28T11:00:00',
        end_datetime: '',
        physician: 'นพ.วิทยา ใจเย็น',
        nurse: 'พว.อรุณี แสงทอง',
        payor: 'BDMS Insurance'
    },
    {
        id: 24,
        datetime: '2026-07-27T20:30:00',
        type: 'IFT-IN',
        mission_type: 'Medical escort',
        mission_code: 'IN-20260727-ME-001',
        mission_sub: 'ME-COM',
        patient_name: 'Mrs. Tanaka Yuki',
        incident: 'HN-640888 / Tanaka Yuki',
        diagnosis: 'Acute liver failure',
        origin: 'Tokyo Narita',
        destination: 'bkk (Bumrungrad)',
        status: 'Completed',
        start_datetime: '2026-07-27T20:30:00',
        end_datetime: '2026-07-27T23:30:00',
        physician: 'นพ.ประเสริฐ กล้าหาญ',
        nurse: 'พว.นิตยา รักษ์พยาบาล',
        payor: 'Bupa'
    },
    {
        id: 25,
        datetime: '2026-07-26T06:00:00',
        type: 'IFT-OUT',
        mission_type: 'Medical escort',
        mission_code: 'OUT-20260726-ME-001',
        mission_sub: 'ME-STR',
        patient_name: 'Mr. Hans Mueller',
        incident: 'HN-710198 / Hans Mueller',
        diagnosis: 'Post-op craniotomy (SDH)',
        origin: 'bkk (Samitivej)',
        destination: 'Frankfurt',
        status: 'On Mission',
        sub_status: 'NON-BDMS Transport',
        start_datetime: '2026-07-26T06:00:00',
        end_datetime: '',
        physician: 'นพ.วิทยา ใจเย็น',
        nurse: 'พว.จิราภรณ์ เมตตา',
        payor: 'BDMS Insurance'
    },
    {
        id: 26,
        datetime: '2026-07-25T13:00:00',
        type: 'IFT-IN',
        mission_type: 'Medical escort',
        mission_code: 'IN-20260725-ME-001',
        mission_sub: 'ME-COM',
        patient_name: 'Ms. Sarah Johnson',
        incident: 'HN-660777 / Sarah Johnson',
        diagnosis: 'Severe burn 40% TBSA',
        origin: 'Singapore Changi',
        destination: 'bkk (Bangkok Hospital)',
        status: 'On Request',
        start_datetime: '2026-07-25T13:00:00',
        end_datetime: '',
        physician: 'พญ.มาลี สุขภาพดี',
        nurse: 'พว.อรุณี แสงทอง',
        payor: 'AIA'
    },
    // ─── Required Review Missions (Completed but flagged for review) ────────
    {
        id: 27,
        datetime: '2026-07-20T09:00:00',
        type: 'IFT-IN',
        mission_type: 'Fixed Wing',
        mission_code: 'IN-20260720-BES-005',
        mission_sub: 'IFT-N',
        patient_name: 'นายวิรัช สมบูรณ์',
        incident: 'HN-640088 / วิรัช สมบูรณ์',
        diagnosis: 'Cardiac tamponade',
        origin: 'bnrt',
        destination: 'bkk (ศิริราช)',
        status: 'Completed', requires_review: true,
        start_datetime: '2026-07-20T09:00:00',
        end_datetime: '2026-07-20T13:30:00',
        physician: 'นพ.สมชาย รักษาดี',
        nurse: 'พว.สุภาพร ใจดี',
        payor: 'BDMS Insurance'
    },
    {
        id: 28,
        datetime: '2026-07-19T14:30:00',
        type: 'IFT-OUT',
        mission_type: 'Rotor Wing',
        mission_code: 'OUT-20260719-RW-002',
        mission_sub: 'HEMS',
        patient_name: 'นางสาวพิมพ์ใจ แสนดี',
        incident: 'HN-680245 / พิมพ์ใจ แสนดี',
        diagnosis: 'Ruptured ectopic pregnancy',
        origin: 'bkk (รามาธิบดี)',
        destination: 'เกาะช้าง',
        status: 'Completed', requires_review: true,
        start_datetime: '2026-07-19T14:30:00',
        end_datetime: '2026-07-19T16:45:00',
        physician: 'พญ.มาลี สุขภาพดี',
        nurse: 'พว.นิตยา รักษ์พยาบาล',
        payor: 'Self-pay'
    },
    {
        id: 29,
        datetime: '2026-07-18T06:15:00',
        type: 'IFT-IN',
        mission_type: 'Medical escort',
        mission_code: 'IN-20260718-ME-002',
        mission_sub: 'ME-COM',
        patient_name: 'Mr. David Chen',
        incident: 'HN-720034 / David Chen',
        diagnosis: 'Status epilepticus',
        origin: 'Hong Kong',
        destination: 'bkk (Bumrungrad)',
        status: 'Completed', requires_review: true,
        start_datetime: '2026-07-18T06:15:00',
        end_datetime: '2026-07-18T12:00:00',
        physician: 'นพ.ธนพล ศิริมงคล',
        nurse: 'พว.จิราภรณ์ เมตตา',
        payor: 'Allianz'
    },
    {
        id: 30,
        datetime: '2026-07-17T20:00:00',
        type: 'IFT-IN',
        mission_type: 'Ground ambulance',
        mission_code: 'IN-20260717-GRD-003',
        mission_sub: 'GRD',
        patient_name: 'นายอำนาจ พลเมือง',
        incident: 'HN-650901 / อำนาจ พลเมือง',
        diagnosis: 'Anaphylactic shock',
        origin: 'พัทยา',
        destination: 'bkk (Bangkok Hospital)',
        status: 'Completed', requires_review: true,
        start_datetime: '2026-07-17T20:00:00',
        end_datetime: '2026-07-17T22:30:00',
        physician: 'นพ.ประเสริฐ กล้าหาญ',
        nurse: 'พว.กัลยา วิชัย',
        payor: 'Thai Health Insurance'
    },
    // ─── Aborted Missions ───────────────────────────────────────────────────
    {
        id: 31,
        datetime: '2026-07-21T10:00:00',
        type: 'IFT-IN',
        mission_type: 'Fixed Wing',
        mission_code: 'IN-20260721-BES-006',
        mission_sub: 'IFT-N',
        patient_name: 'นายธนวัฒน์ เจริญผล',
        incident: 'HN-680334 / ธนวัฒน์ เจริญผล',
        diagnosis: 'Patient expired before transport',
        origin: 'bnrt',
        destination: 'bkk (ศิริราช)',
        status: 'Aborted',
        start_datetime: '2026-07-21T10:00:00',
        end_datetime: '2026-07-21T10:45:00',
        physician: 'นพ.สมชาย รักษาดี',
        nurse: 'พว.สุภาพร ใจดี',
        payor: 'BDMS Insurance'
    },
    {
        id: 32,
        datetime: '2026-07-19T07:30:00',
        type: 'IFT-OUT',
        mission_type: 'Rotor Wing',
        mission_code: 'OUT-20260719-RW-003',
        mission_sub: 'HEMS',
        patient_name: 'นางปราณี ศรีโสภา',
        incident: 'HN-640567 / ปราณี ศรีโสภา',
        diagnosis: 'Weather conditions unsafe',
        origin: 'bkk',
        destination: 'ตราด',
        status: 'Aborted',
        start_datetime: '2026-07-19T07:30:00',
        end_datetime: '2026-07-19T08:00:00',
        physician: 'นพ.วิทยา ใจเย็น',
        nurse: 'พว.อรุณี แสงทอง',
        payor: 'AIA'
    }
];

let allMissions = [...missions];
let currentSort = { col: -1, asc: true };

// ─── Initialize ─────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    updateDateTime();
    setInterval(updateDateTime, 1000);
    loadDashboard();
});

// ─── Date/Time Display ──────────────────────────────────────────────────────
function updateDateTime() {
    const now = new Date();
    const dateStr = now.toLocaleDateString('th-TH', {
        year: 'numeric', month: 'short', day: 'numeric'
    });
    const timeStr = now.toLocaleTimeString('th-TH', {
        hour: '2-digit', minute: '2-digit', second: '2-digit'
    });
    document.getElementById('header-date').textContent = `Date: ${dateStr}`;
    document.getElementById('header-time').textContent = `เวลา: ${timeStr}`;
}

// ─── Load Dashboard ─────────────────────────────────────────────────────────
function loadDashboard() {
    updateStatusCards();
    renderGroupedTables(allMissions);
}

// ─── Mission Type Mapping ───────────────────────────────────────────────────
const missionGroups = {
    'fixed-wing': { match: 'Fixed Wing', label: 'Fixed Wing' },
    'rotor-wing': { match: 'Rotor Wing', label: 'Rotor Wing' },
    'medical-escort': { match: 'Medical escort', label: 'Medical Escort' },
    'ground': { match: 'Ground ambulance', label: 'Ground' }
};

// ─── Render Grouped Tables ──────────────────────────────────────────────────
let groupSortState = {};

function renderGroupedTables(data) {
    Object.keys(missionGroups).forEach(groupKey => {
        const group = missionGroups[groupKey];
        let filtered = data.filter(m => m.mission_type === group.match);
        const tbody = document.getElementById(`tbody-${groupKey}`);
        const countEl = document.getElementById(`count-${groupKey}`);

        // Apply sort (default: datetime descending - newest first)
        const sortState = groupSortState[groupKey] || { col: 'datetime', asc: false };
        filtered.sort((a, b) => {
            const va = new Date(a[sortState.col] || '').getTime() || 0;
            const vb = new Date(b[sortState.col] || '').getTime() || 0;
            return sortState.asc ? va - vb : vb - va;
        });

        countEl.textContent = filtered.length;

        if (filtered.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="15" style="text-align:center; padding:20px; color: var(--text-muted); font-size:12px;">
                        ไม่มีข้อมูล
                    </td>
                </tr>
            `;
        } else {
            tbody.innerHTML = filtered.map(m => renderRow(m)).join('');
        }
    });
}

function sortGroup(groupKey, colField) {
    const current = groupSortState[groupKey];
    if (current && current.col === colField) {
        groupSortState[groupKey] = { col: colField, asc: !current.asc };
    } else {
        groupSortState[groupKey] = { col: colField, asc: true };
    }
    // Re-render with current data
    const currentFiltered = getCurrentFilteredData();
    renderGroupedTables(currentFiltered);
}

function getCurrentFilteredData() {
    if (activeSubStatusFilter) {
        const parentStatus = activeStatusFilter;
        return allMissions.filter(m => m.status === parentStatus && m.sub_status === activeSubStatusFilter);
    }
    if (activeStatusFilter) {
        if (activeStatusFilter === 'all') return allMissions;
        if (activeStatusFilter === 'On Request') return allMissions.filter(m => m.status === 'On Request');
        if (activeStatusFilter === 'Missed/Aborted') return allMissions.filter(m => m.status === 'Missed' || m.status === 'Aborted');
        if (activeStatusFilter === 'Required Review') return allMissions.filter(m => m.status === 'Completed' && m.requires_review === true);
        return allMissions.filter(m => m.status === activeStatusFilter);
    }
    return allMissions;
}

// ─── Render Single Row ──────────────────────────────────────────────────────
function renderRow(m) {
    const dt = formatDateTime(m.datetime);
    const typeBadge = getTypeBadge(m.type);
    const statusBadge = getStatusBadge(m.status, m.requires_review);

    return `
        <tr>
            <td>
                <div class="cell-datetime">
                    <div class="time">${dt.time}</div>
                    <div class="date">${dt.date}</div>
                </div>
            </td>
            <td>${typeBadge}</td>
            <td>${m.mission_type || '-'}</td>
            <td><strong>${m.mission_code || '-'}</strong></td>
            <td>${m.incident ? `<a href="#" class="incident-link">${m.incident}</a>` : '<span class="cell-dash">-</span>'}</td>
            <td>${m.diagnosis || '<span class="cell-dash">-</span>'}</td>
            <td>${m.origin || '<span class="cell-dash">-</span>'}</td>
            <td>${m.destination || '<span class="cell-dash">-</span>'}</td>
            <td>
                <div class="cell-datetime">
                    <div class="date">${formatDateTime(m.start_datetime || m.datetime).date}</div>
                    <div class="time">${formatDateTime(m.start_datetime || m.datetime).time}</div>
                </div>
            </td>
            <td>
                <div class="cell-datetime">
                    <div class="date">${m.end_datetime ? formatDateTime(m.end_datetime).date : '-'}</div>
                    <div class="time">${m.end_datetime ? formatDateTime(m.end_datetime).time : ''}</div>
                </div>
            </td>
            <td>${m.physician || '<span class="cell-dash">-</span>'}</td>
            <td>${m.nurse || '<span class="cell-dash">-</span>'}</td>
            <td>${m.payor || '<span class="cell-dash">-</span>'}</td>
            <td>${statusBadge}</td>
            <td><button class="btn-tool" onclick="viewMission(${m.id})" title="View">📋</button></td>
        </tr>
    `;
}

// ─── Toggle Group ───────────────────────────────────────────────────────────
function toggleGroup(groupKey) {
    const content = document.getElementById(`group-${groupKey}`);
    const toggle = document.getElementById(`toggle-${groupKey}`);

    content.classList.toggle('collapsed');
    toggle.classList.toggle('expanded');
}

// ─── Update Status Cards ────────────────────────────────────────────────────
function updateStatusCards() {
    const total = allMissions.length;
    const newReq = allMissions.filter(m => m.status === 'On Request').length;
    const missedAborted = allMissions.filter(m => m.status === 'Missed' || m.status === 'Aborted').length;
    const inProgress = allMissions.filter(m => m.status === 'In Progress').length;
    const onMission = allMissions.filter(m => m.status === 'On Mission').length;
    const completed = allMissions.filter(m => m.status === 'Completed').length;
    const requiredReview = allMissions.filter(m => m.status === 'Completed' && m.requires_review === true).length;

    document.getElementById('count-total').textContent = total;
    document.getElementById('count-new').textContent = newReq;
    document.getElementById('count-missed-aborted').textContent = missedAborted;
    document.getElementById('count-inprogress').textContent = inProgress;
    document.getElementById('count-onmission').textContent = onMission;
    document.getElementById('count-completed').textContent = completed;
    document.getElementById('count-return').textContent = requiredReview;

    // Update refresh button text
    document.querySelector('.btn-refresh').textContent = `Refresh ${total}`;
}

// ─── Format Helpers ─────────────────────────────────────────────────────────
function formatDateTime(dateStr) {
    if (!dateStr) return { time: '--:--', date: '--' };
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return { time: '--:--', date: dateStr };

    const time = d.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' });
    const date = d.toLocaleDateString('th-TH', { day: '2-digit', month: '2-digit', year: 'numeric' });
    return { time, date };
}

function getTypeBadge(type) {
    switch (type) {
        case 'IFT-IN':
            return '<span class="type-badge ift-in">IFT-IN</span>';
        case 'IFT-OUT':
            return '<span class="type-badge ift-out">IFT-OUT</span>';
        default:
            return `<span class="type-badge other">${type || 'OTHER'}</span>`;
    }
}

function getStatusBadge(status, requiresReview) {
    if (status === 'Completed' && requiresReview) {
        return '<span class="status-badge required-review">Required Review</span>';
    }
    const statusClass = status
        ? status.toLowerCase().replace(/\s+/g, '-')
        : 'undefined';

    return `<span class="status-badge ${statusClass}">${status || '-'}</span>`;
}

// ─── View Mission ───────────────────────────────────────────────────────────
function viewMission(id) {
    const mission = allMissions.find(m => m.id === id);
    if (mission) {
        alert(`Mission: ${mission.mission_code}\nType: ${mission.type}\nStatus: ${mission.status}\nDiagnosis: ${mission.diagnosis || '-'}\nOrigin: ${mission.origin || '-'}\nDestination: ${mission.destination || '-'}`);
    }
}

// ─── Tab View Toggle ────────────────────────────────────────────────────────
function setView(view, btn) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
}

// ─── Filter by Resource (Dropdown) ──────────────────────────────────────────
function filterByResource(value) {
    if (value === 'all') {
        allMissions = [...missions];
    } else {
        allMissions = missions.filter(m => m.type === value);
    }
    // Re-apply date filter if active
    applyDateFilter();
    activeStatusFilter = null;
    clearCardActiveState();
    updateStatusCards();
    renderGroupedTables(allMissions);
}

// ─── Filter by Date Range ───────────────────────────────────────────────────
function filterByDateRange() {
    const startInput = document.getElementById('filter-start-date').value;
    const endInput = document.getElementById('filter-end-date').value;

    // Reset to base (respect resource filter)
    const resourceValue = document.getElementById('resource-select').value;
    if (resourceValue === 'all') {
        allMissions = [...missions];
    } else {
        allMissions = missions.filter(m => m.type === resourceValue);
    }

    // Apply date filter
    applyDateFilter();

    // Clear status filter
    activeStatusFilter = null;
    clearCardActiveState();
    updateStatusCards();
    renderGroupedTables(allMissions);

    // Update subtitle
    if (startInput || endInput) {
        const startStr = startInput ? new Date(startInput).toLocaleDateString('th-TH', { day: '2-digit', month: 'short', year: 'numeric' }) : '...';
        const endStr = endInput ? new Date(endInput).toLocaleDateString('th-TH', { day: '2-digit', month: 'short', year: 'numeric' }) : '...';
        document.getElementById('brief-subtitle').textContent = `Showing missions from ${startStr} to ${endStr}`;
    }
}

function applyDateFilter() {
    const startInput = document.getElementById('filter-start-date').value;
    const endInput = document.getElementById('filter-end-date').value;

    if (startInput) {
        const startTime = new Date(startInput).getTime();
        allMissions = allMissions.filter(m => new Date(m.datetime).getTime() >= startTime);
    }
    if (endInput) {
        const endTime = new Date(endInput).getTime();
        allMissions = allMissions.filter(m => new Date(m.datetime).getTime() <= endTime);
    }
}

function clearDateFilter() {
    document.getElementById('filter-start-date').value = '';
    document.getElementById('filter-end-date').value = '';
    document.getElementById('brief-subtitle').textContent = 'Summary missions';

    // Reset with resource filter only
    const resourceValue = document.getElementById('resource-select').value;
    if (resourceValue === 'all') {
        allMissions = [...missions];
    } else {
        allMissions = missions.filter(m => m.type === resourceValue);
    }

    activeStatusFilter = null;
    clearCardActiveState();
    updateStatusCards();
    renderGroupedTables(allMissions);
}

// ─── Filter by Status (Card Click) ─────────────────────────────────────────
let activeStatusFilter = null;
let activeSubStatusFilter = null;

function filterByStatus(status) {
    // Clear sub-status
    activeSubStatusFilter = null;
    clearSubCardActiveState();

    // Toggle: click same card again to clear filter
    if (activeStatusFilter === status) {
        activeStatusFilter = null;
        clearCardActiveState();
        hideSubStatusCards('In Progress');
        hideSubStatusCards('On Mission');
        renderGroupedTables(allMissions);
        return;
    }

    activeStatusFilter = status;
    setCardActiveState(status);

    // Show/hide sub-status cards
    if (status === 'In Progress') {
        showSubStatusCards('In Progress');
        hideSubStatusCards('On Mission');
    } else if (status === 'On Mission') {
        showSubStatusCards('On Mission');
        hideSubStatusCards('In Progress');
    } else {
        hideSubStatusCards('In Progress');
        hideSubStatusCards('On Mission');
    }

    let filtered;
    if (status === 'all') {
        filtered = allMissions;
    } else if (status === 'On Request') {
        filtered = allMissions.filter(m => m.status === 'On Request');
    } else if (status === 'Missed/Aborted') {
        filtered = allMissions.filter(m => m.status === 'Missed' || m.status === 'Aborted');
    } else if (status === 'Required Review') {
        filtered = allMissions.filter(m => m.status === 'Completed' && m.requires_review === true);
    } else {
        filtered = allMissions.filter(m => m.status === status);
    }

    renderGroupedTables(filtered);

    // Auto-expand groups that have data, collapse empty ones
    Object.keys(missionGroups).forEach(groupKey => {
        const group = missionGroups[groupKey];
        const hasData = filtered.some(m => m.mission_type === group.match);
        const content = document.getElementById(`group-${groupKey}`);
        const toggle = document.getElementById(`toggle-${groupKey}`);

        if (hasData) {
            content.classList.remove('collapsed');
            toggle.classList.add('expanded');
        } else {
            content.classList.add('collapsed');
            toggle.classList.remove('expanded');
        }
    });
}

// ─── Sub-Status Cards ───────────────────────────────────────────────────────
function showSubStatusCards(parentStatus) {
    if (parentStatus === 'In Progress') {
        const container = document.getElementById('sub-status-cards-inprogress');
        container.style.display = 'flex';

        const inProgressMissions = allMissions.filter(m => m.status === 'In Progress');
        document.getElementById('count-sub-mcd').textContent = inProgressMissions.filter(m => m.sub_status === 'MCD Consult').length;
        document.getElementById('count-sub-financial').textContent = inProgressMissions.filter(m => m.sub_status === 'Financial Process').length;
        document.getElementById('count-sub-referral').textContent = inProgressMissions.filter(m => m.sub_status === 'Referral Planning').length;
        document.getElementById('count-sub-transport').textContent = inProgressMissions.filter(m => m.sub_status === 'Transport Request').length;
    } else if (parentStatus === 'On Mission') {
        const container = document.getElementById('sub-status-cards-onmission');
        container.style.display = 'flex';

        const onMissionMissions = allMissions.filter(m => m.status === 'On Mission');
        document.getElementById('count-sub-response').textContent = onMissionMissions.filter(m => m.sub_status === 'BDMS Response').length;
        document.getElementById('count-sub-transport-om').textContent = onMissionMissions.filter(m => m.sub_status === 'BDMS Transport').length;
        document.getElementById('count-sub-nonbdms').textContent = onMissionMissions.filter(m => m.sub_status === 'NON-BDMS Transport').length;
    }
}

function hideSubStatusCards(parentStatus) {
    if (parentStatus === 'In Progress') {
        document.getElementById('sub-status-cards-inprogress').style.display = 'none';
    } else if (parentStatus === 'On Mission') {
        document.getElementById('sub-status-cards-onmission').style.display = 'none';
    } else {
        document.getElementById('sub-status-cards-inprogress').style.display = 'none';
        document.getElementById('sub-status-cards-onmission').style.display = 'none';
    }
}

function filterBySubStatus(parentStatus, subStatus) {
    // Toggle: click same sub-card again to show all of parent status
    if (activeSubStatusFilter === subStatus) {
        activeSubStatusFilter = null;
        clearSubCardActiveState();
        const filtered = allMissions.filter(m => m.status === parentStatus);
        renderGroupedTables(filtered);
        expandGroupsWithData(filtered);
        return;
    }

    activeSubStatusFilter = subStatus;
    setSubCardActiveState(subStatus);

    // Filter by sub_status
    const filtered = allMissions.filter(m => m.status === parentStatus && m.sub_status === subStatus);
    renderGroupedTables(filtered);
    expandGroupsWithData(filtered);
}

function expandGroupsWithData(filtered) {
    Object.keys(missionGroups).forEach(groupKey => {
        const group = missionGroups[groupKey];
        const hasData = filtered.some(m => m.mission_type === group.match);
        const content = document.getElementById(`group-${groupKey}`);
        const toggle = document.getElementById(`toggle-${groupKey}`);

        if (hasData) {
            content.classList.remove('collapsed');
            toggle.classList.add('expanded');
        } else {
            content.classList.add('collapsed');
            toggle.classList.remove('expanded');
        }
    });
}

function setSubCardActiveState(subStatus) {
    clearSubCardActiveState();
    const subCards = document.querySelectorAll('.sub-status-card');
    subCards.forEach(card => {
        const label = card.querySelector('.sub-card-label').textContent.trim();
        if (label === subStatus) {
            card.classList.add('active-sub');
        }
    });
}

function clearSubCardActiveState() {
    document.querySelectorAll('.sub-status-card').forEach(card => {
        card.classList.remove('active-sub');
    });
}

function setCardActiveState(status) {
    clearCardActiveState();
    const cardMap = {
        'all': '.card-total',
        'On Request': '.card-new',
        'Missed/Aborted': '.card-missed-aborted',
        'In Progress': '.card-inprogress',
        'On Mission': '.card-onmission',
        'Completed': '.card-completed',
        'Required Review': '.card-return'
    };
    const selector = cardMap[status];
    if (selector) {
        document.querySelector(selector).classList.add('active-filter');
    }
}

function clearCardActiveState() {
    document.querySelectorAll('.status-card').forEach(card => {
        card.classList.remove('active-filter');
    });
}
