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

// Extended mock data (2026-07-29 → 2026-12-31) comes from mock-data-extended.js
const baseMissions = [...missions, ...(typeof extraMissions !== 'undefined' ? extraMissions : [])];
let allMissions = [...baseMissions];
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
    const clockParts = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {
        weekday: 'long', day: '2-digit', month: 'long', year: 'numeric'
    }).formatToParts(now).map(p => [p.type, p.value]));
    document.getElementById('clock-date').textContent =
        `${clockParts.weekday}, ${clockParts.day} ${clockParts.month} ${clockParts.year}`;
    document.getElementById('clock-time').textContent =
        now.toLocaleTimeString('en-GB', { hour12: false });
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
let lastRenderedData = allMissions;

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
    lastRenderedData = data;
    if (missionView === 'calendar') renderCalendar();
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
function typeBreakdown(list) {
    const inCount = list.filter(m => m.type === 'IFT-IN').length;
    const outCount = list.filter(m => m.type === 'IFT-OUT').length;
    return `IN: ${inCount} · OUT: ${outCount} · Other: ${list.length - inCount - outCount}`;
}
function updateStatusCards() {
    const groups = {
        total: allMissions,
        new: allMissions.filter(m => m.status === 'On Request'),
        'missed-aborted': allMissions.filter(m => m.status === 'Missed' || m.status === 'Aborted'),
        inprogress: allMissions.filter(m => m.status === 'In Progress'),
        onmission: allMissions.filter(m => m.status === 'On Mission'),
        completed: allMissions.filter(m => m.status === 'Completed'),
        return: allMissions.filter(m => m.status === 'Completed' && m.requires_review === true)
    };
    Object.entries(groups).forEach(([key, list]) => {
        document.getElementById(`count-${key}`).textContent = list.length;
        document.getElementById(`types-${key}`).textContent = typeBreakdown(list);
    });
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
        allMissions = [...baseMissions];
    } else {
        allMissions = baseMissions.filter(m => m.type === value);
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

    // Reset to base (respect resource filter)
    const resourceValue = document.getElementById('resource-select').value;
    if (resourceValue === 'all') {
        allMissions = [...baseMissions];
    } else {
        allMissions = baseMissions.filter(m => m.type === resourceValue);
    }

    // Apply date filter
    applyDateFilter();

    // Clear status filter
    activeStatusFilter = null;
    clearCardActiveState();
    updateStatusCards();
    renderGroupedTables(allMissions);

    updateRangeSubtitle();
}
// Combined date + time value ('YYYY-MM-DDTHH:MM'), or '' when no date is chosen
function getRangeValue(which) {
    const date = document.getElementById(`filter-${which}-date`).value;
    if (!date) return '';
    const time = document.getElementById(`filter-${which}-time`).value || '00:00';
    return `${date}T${time}`;
}
function formatRangeValue(value) {
    if (!value) return '...';
    const [d, t] = value.split('T');
    const [y, m, day] = d.split('-');
    return `${day}-${m}-${y} ${t}`;
}
function updateRangeSubtitle() {
    const start = getRangeValue('start');
    const end = getRangeValue('end');
    document.getElementById('brief-subtitle').textContent =
        (start || end) ? `${formatRangeValue(start)} - ${formatRangeValue(end)}` : 'All dates';
}

function applyDateFilter() {
    const startInput = getRangeValue('start');
    const endInput = getRangeValue('end');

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
    document.getElementById('filter-start-time').value = '00:00';
    document.getElementById('filter-end-time').value = '00:00';
    updateRangeSubtitle();

    // Reset with resource filter only
    const resourceValue = document.getElementById('resource-select').value;
    if (resourceValue === 'all') {
        allMissions = [...baseMissions];
    } else {
        allMissions = baseMissions.filter(m => m.type === resourceValue);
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

// ─── Mission View (List / Calendar) ─────────────────────────────────────────
let missionView = 'list';
let calView = 'month';          // 'day' | 'week' | 'month' | 'year'
let calAnchor = null;           // Date that decides which period is displayed
let selectedDay = null;         // Date whose cases are listed in the side panel
let selectedMissionId = null;   // Case shown in the detail panel
const expandedCalendarDays = new Set();
const CAL_MAX_CHIPS = 3;
const CAL_WEEKDAYS = ['อา.', 'จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.'];
const CAL_VIEWS = [['day', 'วัน'], ['week', 'สัปดาห์'], ['month', 'เดือน'], ['year', 'ปี']];

function setMissionView(view) {
    missionView = view;
    document.getElementById('view-btn-list').classList.toggle('active', view === 'list');
    document.getElementById('view-btn-calendar').classList.toggle('active', view === 'calendar');
    document.getElementById('list-view').hidden = view !== 'list';
    document.getElementById('calendar-view').hidden = view !== 'calendar';
    if (view === 'calendar') renderCalendar();
}
function escapeHtml(str) {
    return String(str ?? '').replace(/[&<>"']/g, c => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
}
// ─── Date helpers ───
function dateKey(d) {
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${mm}-${dd}`;
}
function parseKey(key) {
    const [y, m, d] = key.split('-').map(Number);
    return new Date(y, m - 1, d);
}
function addDays(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
function startOfWeek(d) { return addDays(d, -d.getDay()); }
function groupMissionsByDay(data) {
    const byDay = {};
    let undated = 0;
    data.forEach(m => {
        const d = new Date(m.datetime);
        if (isNaN(d.getTime())) { undated++; return; }
        (byDay[dateKey(d)] = byDay[dateKey(d)] || []).push(m);
    });
    Object.values(byDay).forEach(list =>
        list.sort((a, b) => new Date(a.datetime) - new Date(b.datetime)));
    return { byDay, undated };
}
// Initial day: today if it has missions, otherwise the day of the latest mission.
function pickInitialDay(data) {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const dates = data.map(m => new Date(m.datetime)).filter(d => !isNaN(d.getTime()));
    if (dates.length === 0) return today;
    if (dates.some(d => dateKey(d) === dateKey(today))) return today;
    const latest = new Date(Math.max(...dates.map(d => d.getTime())));
    return new Date(latest.getFullYear(), latest.getMonth(), latest.getDate());
}
// Returns [start, endExclusive) of the displayed period
function getPeriodRange() {
    const a = calAnchor;
    switch (calView) {
        case 'day':  return [a, addDays(a, 1)];
        case 'week': { const s = startOfWeek(a); return [s, addDays(s, 7)]; }
        case 'year': return [new Date(a.getFullYear(), 0, 1), new Date(a.getFullYear() + 1, 0, 1)];
        default:     return [new Date(a.getFullYear(), a.getMonth(), 1), new Date(a.getFullYear(), a.getMonth() + 1, 1)];
    }
}
function getPeriodTitle() {
    const a = calAnchor;
    const [start, end] = getPeriodRange();
    switch (calView) {
        case 'day':
            return a.toLocaleDateString('th-TH', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
        case 'week': {
            const last = addDays(end, -1);
            const from = start.toLocaleDateString('th-TH', { day: 'numeric', month: 'short' });
            const to = last.toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: 'numeric' });
            return `${from} – ${to}`;
        }
        case 'year':
            return a.toLocaleDateString('th-TH', { year: 'numeric' });
        default:
            return a.toLocaleDateString('th-TH', { month: 'long', year: 'numeric' });
    }
}
// ─── Navigation / selection ───
function setCalView(view) {
    calView = view;
    if (selectedDay) calAnchor = selectedDay;
    renderCalendar();
}
function shiftCalendar(delta) {
    const a = calAnchor;
    if (calView === 'day') calAnchor = addDays(a, delta);
    else if (calView === 'week') calAnchor = addDays(a, 7 * delta);
    else if (calView === 'month') calAnchor = new Date(a.getFullYear(), a.getMonth() + delta, 1);
    else calAnchor = new Date(a.getFullYear() + delta, a.getMonth(), 1);
    renderCalendar();
}
function goToCalendarToday() {
    const now = new Date();
    calAnchor = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    selectedDay = calAnchor;
    selectedMissionId = null;
    renderCalendar();
}
function selectDay(key) {
    selectedDay = parseKey(key);
    calAnchor = selectedDay;
    selectedMissionId = null;
    renderCalendar();
}
function openMonthFromYear(monthIndex) {
    calAnchor = new Date(calAnchor.getFullYear(), monthIndex, 1);
    calView = 'month';
    renderCalendar();
}
function openMission(id) {
    const m = (lastRenderedData || []).find(x => x.id === id);
    if (!m) return;
    const d = new Date(m.datetime);
    if (!isNaN(d.getTime())) {
        selectedDay = new Date(d.getFullYear(), d.getMonth(), d.getDate());
        calAnchor = selectedDay;
    }
    selectedMissionId = id;
    renderCalendar();
}
function closeMissionDetail() {
    selectedMissionId = null;
    renderCalendar();
}
function toggleCalendarDay(key) {
    if (expandedCalendarDays.has(key)) expandedCalendarDays.delete(key);
    else expandedCalendarDays.add(key);
    renderCalendar();
}
// ─── Rendering: shared pieces ───
function statusClassOf(m) {
    if (m.status === 'Completed' && m.requires_review) return 'required-review';
    return m.status ? m.status.toLowerCase().replace(/\s+/g, '-') : 'undefined';
}
function renderChip(m) {
    const t = formatDateTime(m.datetime).time;
    const label = `${t} ${m.mission_code || m.type || ''}`;
    const title = `${m.mission_code || '-'} | ${m.mission_type || '-'} | ${m.status || '-'}`;
    const sel = m.id === selectedMissionId ? ' cal-chip-selected' : '';
    return `<button class="cal-chip ${statusClassOf(m)}${sel}" title="${escapeHtml(title)}" onclick="event.stopPropagation(); openMission(${Number(m.id)})">${escapeHtml(label)}</button>`;
}
function renderDayCell(date, list, opts = {}) {
    const key = dateKey(date);
    const expanded = expandedCalendarDays.has(key);
    const limit = opts.maxChips ?? Infinity;
    const visible = expanded ? list : list.slice(0, limit);
    let more = '';
    if (list.length > limit) {
        more = `<button class="cal-more" onclick="event.stopPropagation(); toggleCalendarDay('${key}')">${expanded ? 'ย่อ' : `+${list.length - limit} เพิ่มเติม`}</button>`;
    }
    const cls = ['cal-cell'];
    if (key === dateKey(new Date())) cls.push('cal-today');
    if (selectedDay && key === dateKey(selectedDay)) cls.push('cal-selected');
    if (opts.tall) cls.push('cal-cell-tall');
    return `
        <div class="${cls.join(' ')}" onclick="selectDay('${key}')">
            <div class="cal-day-number">${date.getDate()}</div>
            ${visible.map(renderChip).join('')}${more}
        </div>`;
}
// ─── Rendering: views ───
function renderMonthView(byDay) {
    const year = calAnchor.getFullYear();
    const month = calAnchor.getMonth();
    const firstWeekday = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const totalCells = Math.ceil((firstWeekday + daysInMonth) / 7) * 7;
    let cells = '';
    for (let i = 0; i < totalCells; i++) {
        const dayNum = i - firstWeekday + 1;
        if (dayNum < 1 || dayNum > daysInMonth) { cells += '<div class="cal-cell cal-cell-empty"></div>'; continue; }
        const date = new Date(year, month, dayNum);
        cells += renderDayCell(date, byDay[dateKey(date)] || [], { maxChips: CAL_MAX_CHIPS });
    }
    return `<div class="cal-grid">
        ${CAL_WEEKDAYS.map(w => `<div class="cal-weekday">${w}</div>`).join('')}${cells}</div>`;
}
function renderWeekView(byDay) {
    const start = startOfWeek(calAnchor);
    let heads = '', cells = '';
    for (let i = 0; i < 7; i++) {
        const date = addDays(start, i);
        heads += `<div class="cal-weekday">${CAL_WEEKDAYS[i]} ${date.getDate()}</div>`;
        cells += renderDayCell(date, byDay[dateKey(date)] || [], { tall: true });
    }
    return `<div class="cal-grid">${heads}${cells}</div>`;
}
function renderDayView(byDay) {
    const list = byDay[dateKey(calAnchor)] || [];
    let rows = '';
    for (let h = 0; h < 24; h++) {
        const inHour = list.filter(m => new Date(m.datetime).getHours() === h);
        rows += `
            <div class="cal-hour-row${inHour.length ? ' has-items' : ''}">
                <div class="cal-hour-label">${String(h).padStart(2, '0')}:00</div>
                <div class="cal-hour-items">${inHour.map(renderChip).join('')}</div>
            </div>`;
    }
    return `<div class="cal-day-timeline">${rows}</div>`;
}
function renderYearView(byDay) {
    const year = calAnchor.getFullYear();
    const todayKey = dateKey(new Date());
    let months = '';
    for (let mi = 0; mi < 12; mi++) {
        const first = new Date(year, mi, 1);
        const daysInMonth = new Date(year, mi + 1, 0).getDate();
        let count = 0;
        let cells = '';
        for (let i = 0; i < first.getDay(); i++) cells += '<span class="cal-mini-empty"></span>';
        for (let d = 1; d <= daysInMonth; d++) {
            const key = dateKey(new Date(year, mi, d));
            const n = (byDay[key] || []).length;
            count += n;
            const cls = ['cal-mini-day'];
            if (n) cls.push(n >= 4 ? 'heat-3' : n >= 2 ? 'heat-2' : 'heat-1');
            if (key === todayKey) cls.push('cal-mini-today');
            if (selectedDay && key === dateKey(selectedDay)) cls.push('cal-mini-selected');
            cells += `<button class="${cls.join(' ')}" title="${n} missions" onclick="selectDay('${key}')">${d}</button>`;
        }
        const name = first.toLocaleDateString('th-TH', { month: 'long' });
        months += `
            <div class="cal-mini-month">
                <button class="cal-mini-title" onclick="openMonthFromYear(${mi})">${name}<span>${count}</span></button>
                <div class="cal-mini-grid">
                    ${CAL_WEEKDAYS.map(w => `<span class="cal-mini-wd">${w.charAt(0)}</span>`).join('')}${cells}
                </div>
            </div>`;
    }
    return `<div class="cal-year-grid">${months}</div>`;
}
// ─── Rendering: side panel ───
function renderSidePanel(byDay) {
    const mission = selectedMissionId != null
        ? (lastRenderedData || []).find(m => m.id === selectedMissionId) : null;
    if (mission) return renderMissionDetail(mission);
    if (!selectedDay) {
        return '<div class="cal-side-empty">เลือกวันที่เพื่อดู case</div>';
    }
    const list = byDay[dateKey(selectedDay)] || [];
    const title = selectedDay.toLocaleDateString('th-TH', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    const items = list.length === 0
        ? '<div class="cal-side-empty">ไม่มี case ในวันนี้</div>'
        : list.map(m => `
            <button class="cal-case-item" onclick="openMission(${Number(m.id)})">
                <div class="cal-case-top">
                    <span class="cal-case-time">${escapeHtml(formatDateTime(m.datetime).time)}</span>
                    ${getStatusBadge(m.status, m.requires_review)}
                </div>
                <div class="cal-case-code">${escapeHtml(m.mission_code || '-')}</div>
                <div class="cal-case-meta">${escapeHtml(m.mission_type || '-')} · ${escapeHtml(m.origin || '-')} → ${escapeHtml(m.destination || '-')}</div>
            </button>`).join('');
    return `
        <div class="cal-side-header">
            <div class="cal-side-title">${title}</div>
            <div class="cal-side-count">${list.length} cases</div>
        </div>
        <div class="cal-case-list">${items}</div>`;
}
function renderMissionDetail(m) {
    const fmt = v => {
        if (!v) return '-';
        const f = formatDateTime(v);
        return `${f.date} ${f.time}`;
    };
    const rows = [
        ['Case ID', escapeHtml(m.mission_code || '-')],
        ['Type', getTypeBadge(m.type)],
        ['Mission Type', escapeHtml([m.mission_type, m.mission_sub].filter(Boolean).join(' / ') || '-')],
        ['Status', getStatusBadge(m.status, m.requires_review) + (m.sub_status ? ` <span class="cal-detail-sub">${escapeHtml(m.sub_status)}</span>` : '')],
        ['Patient', escapeHtml(m.patient_name || '-')],
        ['HN / Name', escapeHtml(m.incident || '-')],
        ['Diagnosis', escapeHtml(m.diagnosis || '-')],
        ['Origin', escapeHtml(m.origin || '-')],
        ['Destination', escapeHtml(m.destination || '-')],
        ['Date/Time', escapeHtml(fmt(m.datetime))],
        ['Start', escapeHtml(fmt(m.start_datetime || m.datetime))],
        ['End', escapeHtml(fmt(m.end_datetime))],
        ['Physician', escapeHtml(m.physician || '-')],
        ['Nurse', escapeHtml(m.nurse || '-')],
        ['Payor', escapeHtml(m.payor || '-')]
    ];
    return `
        <div class="cal-side-header">
            <button class="btn-action" onclick="closeMissionDetail()">← กลับ</button>
            <div class="cal-side-title">รายละเอียด Case</div>
        </div>
        <dl class="cal-detail">
            ${rows.map(([k, v]) => `<div class="cal-detail-row"><dt>${k}</dt><dd>${v}</dd></div>`).join('')}
        </dl>`;
}
// ─── Rendering: calendar shell ───
function renderCalendar() {
    const container = document.getElementById('calendar-view');
    const data = lastRenderedData || [];
    if (!selectedDay) selectedDay = pickInitialDay(data);
    if (!calAnchor) calAnchor = selectedDay;
    const { byDay, undated } = groupMissionsByDay(data);
    const [start, end] = getPeriodRange();
    const periodCount = data.filter(m => {
        const d = new Date(m.datetime);
        return !isNaN(d.getTime()) && d >= start && d < end;
    }).length;
    const body = { day: renderDayView, week: renderWeekView, month: renderMonthView, year: renderYearView }[calView](byDay);
    container.innerHTML = `
        <div class="cal-toolbar">
            <div class="cal-nav">
                <button class="btn-action" onclick="shiftCalendar(-1)" aria-label="ก่อนหน้า">◀</button>
                <button class="btn-action" onclick="goToCalendarToday()">วันนี้</button>
                <button class="btn-action" onclick="shiftCalendar(1)" aria-label="ถัดไป">▶</button>
            </div>
            <div class="cal-title">${escapeHtml(getPeriodTitle())}</div>
            <div class="cal-toolbar-right">
                <div class="view-toggle" role="group" aria-label="Calendar range">
                    ${CAL_VIEWS.map(([v, label]) => `<button class="view-toggle-btn${v === calView ? ' active' : ''}" onclick="setCalView('${v}')">${label}</button>`).join('')}
                </div>
                <div class="cal-summary">${periodCount} missions${undated ? ` · ${undated} ไม่มีวันที่` : ''}</div>
            </div>
        </div>
        <div class="cal-layout">
            <div class="cal-main">${body}</div>
            <aside class="cal-side">${renderSidePanel(byDay)}</aside>
        </div>`;
}
