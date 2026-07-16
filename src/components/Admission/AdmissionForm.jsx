import React, { useState } from 'react';
import { toast } from 'sonner';
import HeroSection from '../common/components/HeroSection';
import { admissionFormHero } from '../common/data/heroData';
import { useSettings } from '../../hooks/usePublicData';
import { api, errMessage } from '../../lib/api';

const DEFAULT_OPTIONS = {
    admissionType: [
        { value: 'DFY', label: 'Direct 1st Year' },
        { value: 'DSY', label: 'Direct 2nd Year' },
        { value: 'DTY', label: 'Direct 3rd Year' },
    ],
    admissionBaseMode: [
        { value: 'After 10th', label: 'After 10th' },
        { value: '12th', label: '12th' },
        { value: 'MCVC', label: 'MCVC' },
        { value: 'ITI', label: 'ITI' },
        { value: 'COE', label: 'COE' },
    ],
    courseCode: [
        { value: 'CM', label: 'Computer Technology' },
        { value: 'IF', label: 'Information Technology' },
        { value: 'EE', label: 'Electrical Engineering' },
        { value: 'EJ', label: 'Electronics & Telecommunication' },
        { value: 'ME', label: 'Mechanical Engineering' },
        { value: 'CE', label: 'Civil Engineering' },
    ],
    gender: [
        { value: 'Male', label: 'Male' },
        { value: 'Female', label: 'Female' },
        { value: 'Other', label: 'Other' },
    ],
    religion: [
        { value: 'Hindu', label: 'Hindu' }, { value: 'Muslim', label: 'Muslim' },
        { value: 'Buddhist', label: 'Buddhist' }, { value: 'Christian', label: 'Christian' },
        { value: 'Sikh', label: 'Sikh' }, { value: 'Jain', label: 'Jain' }, { value: 'Parsi', label: 'Parsi' },
    ],
    category: [
        { value: 'OPEN', label: 'OPEN' }, { value: 'SC', label: 'SC' }, { value: 'ST', label: 'ST' },
        { value: 'VJ', label: 'VJ' }, { value: 'DT', label: 'DT' }, { value: 'NT-A', label: 'NT-A' },
        { value: 'NT-B', label: 'NT-B' }, { value: 'NT-C', label: 'NT-C' }, { value: 'NT-D', label: 'NT-D' },
        { value: 'OBC', label: 'OBC' }, { value: 'SBC', label: 'SBC' },
    ],
};
const DEFAULT_DEFAULTS = { nationality: 'Indian', district: 'Nashik', state: 'Maharashtra', country: 'India' };

const AdmissionForm = () => {
    const { data: settings } = useSettings();
    const cfg = settings?.admissionForm;
    const options = {
        admissionType: cfg?.admissionType?.length ? cfg.admissionType : DEFAULT_OPTIONS.admissionType,
        admissionBaseMode: cfg?.admissionBaseMode?.length ? cfg.admissionBaseMode : DEFAULT_OPTIONS.admissionBaseMode,
        courseCode: cfg?.courseCode?.length ? cfg.courseCode : DEFAULT_OPTIONS.courseCode,
        gender: cfg?.gender?.length ? cfg.gender : DEFAULT_OPTIONS.gender,
        religion: cfg?.religion?.length ? cfg.religion : DEFAULT_OPTIONS.religion,
        category: cfg?.category?.length ? cfg.category : DEFAULT_OPTIONS.category,
    };
    const defaults = cfg?.defaults || DEFAULT_DEFAULTS;
    const heading = cfg?.heading || 'Student Admission Form';
    const footerNote = cfg?.footerNote || '';

    const [formData, setFormData] = useState({
        sat: '',
        sabm: '',
        sccs: '',
        sgnd: '',
        sname: '',
        scno: '',
        email: '',
        sdob: '',
        spob: '',
        slsc: '',
        sn: defaults.nationality || 'Indian',
        sr: '',
        sc: '',
        ssc: '',
        sfname: '',
        sfcno: '',
        stasa: '',
        stad: defaults.district || 'Nashik',
        stas: defaults.state || 'Maharashtra',
        stac: defaults.country || 'India',
    });

    const [errors, setErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.sat) newErrors.sat = 'Admission Type is required.';
        if (!formData.sabm) newErrors.sabm = 'Admission Base Mode is required.';
        if (!formData.sccs) newErrors.sccs = 'Course Code is required.';
        if (!formData.sgnd) newErrors.sgnd = 'Gender is required.';
        if (!formData.sname.trim()) newErrors.sname = 'Student Full Name is required.';
        if (!formData.scno || !/^[0-9]{10}$/.test(formData.scno)) newErrors.scno = 'Enter a valid 10-digit contact number.';
        if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Enter a valid email address.';
        if (!formData.sdob) newErrors.sdob = 'Date of Birth is required.';
        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setSubmitting(true);
        try {
            await api.post('/public/admissions', {
                admissionType: formData.sat,
                admissionBaseMode: formData.sabm,
                courseCode: formData.sccs,
                gender: formData.sgnd,
                studentName: formData.sname,
                studentContact: formData.scno,
                email: formData.email,
                dob: formData.sdob,
                placeOfBirth: formData.spob,
                latestSchool: formData.slsc,
                nationality: formData.sn,
                religion: formData.sr,
                category: formData.sc,
                subCaste: formData.ssc,
                fatherName: formData.sfname,
                fatherContact: formData.sfcno,
                streetAddress: formData.stasa,
                district: formData.stad,
                state: formData.stas,
                country: formData.stac,
            });
            toast.success('Your application has been submitted successfully.');
            setFormData((prev) => ({
                ...prev,
                sat: '', sabm: '', sccs: '', sgnd: '', sname: '', scno: '', email: '',
                sdob: '', spob: '', slsc: '', sr: '', sc: '', ssc: '', sfname: '', sfcno: '', stasa: '',
            }));
        } catch (err) {
            toast.error(errMessage(err, 'Something went wrong. Please try again.'));
        } finally {
            setSubmitting(false);
        }
    };

    const inputClass = (field) =>
        `w-full border rounded px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-1 focus:ring-blue-400 bg-white ${errors[field] ? 'border-red-500' : 'border-gray-300'}`;

    const selectClass = (field) =>
        `w-full border rounded px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-1 focus:ring-blue-400 bg-white appearance-none ${errors[field] ? 'border-red-500' : 'border-gray-300'}`;

    const SectionTitle = ({ title }) => (
        <h5 className="text-base font-bold text-gray-800 border-b border-gray-300 pb-2 mb-5">{title}</h5>
    );

    const Field = ({ label, required, error, children }) => (
        <div className="flex flex-col gap-1">
            <label className="text-sm text-gray-700">
                {label} {required && <span className="text-red-500">*</span>}
            </label>
            {children}
            {error && <p className="text-xs text-red-500 mt-0.5">{error}</p>}
        </div>
    );

    const SelectWrapper = ({ children }) => (
        <div className="relative">
            {children}
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs">▾</span>
        </div>
    );

    return (
        <div>
            {/* Hero Section */}
            <HeroSection {...admissionFormHero} />

            <section className="bg-white py-10 px-4">
                <div className="max-w-4xl mx-auto">

                    <h3 className="text-xl font-bold text-center text-gray-900 mb-8">{heading}</h3>

                    <form onSubmit={handleSubmit} noValidate>

                        {/* ── Admission Details ── */}
                        <div className="mb-8">
                            <SectionTitle title="Admission Details" />
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">

                                <Field label="Admission Type" required error={errors.sat}>
                                    <SelectWrapper>
                                        <select name="sat" value={formData.sat} onChange={handleChange} className={selectClass('sat')}>
                                            <option value="">Select</option>
                                            {options.admissionType.map((o) => (
                                                <option key={o.value} value={o.value}>{o.label}</option>
                                            ))}
                                        </select>
                                    </SelectWrapper>
                                </Field>

                                <Field label="Admission Base Mode" required error={errors.sabm}>
                                    <SelectWrapper>
                                        <select name="sabm" value={formData.sabm} onChange={handleChange} className={selectClass('sabm')}>
                                            <option value="">Select</option>
                                            {options.admissionBaseMode.map((o) => (
                                                <option key={o.value} value={o.value}>{o.label}</option>
                                            ))}
                                        </select>
                                    </SelectWrapper>
                                </Field>

                                <Field label="Course Code" required error={errors.sccs}>
                                    <SelectWrapper>
                                        <select name="sccs" value={formData.sccs} onChange={handleChange} className={selectClass('sccs')}>
                                            <option value="">Select</option>
                                            {options.courseCode.map((o) => (
                                                <option key={o.value} value={o.value}>{o.label}</option>
                                            ))}
                                        </select>
                                    </SelectWrapper>
                                </Field>

                                <Field label="Gender" required error={errors.sgnd}>
                                    <SelectWrapper>
                                        <select name="sgnd" value={formData.sgnd} onChange={handleChange} className={selectClass('sgnd')}>
                                            <option value="">Select</option>
                                            {options.gender.map((o) => (
                                                <option key={o.value} value={o.value}>{o.label}</option>
                                            ))}
                                        </select>
                                    </SelectWrapper>
                                </Field>

                            </div>
                        </div>

                        {/* ── Student Details ── */}
                        <div className="mb-8">
                            <SectionTitle title="Student Details" />
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">

                                <Field label="Student Full Name" required error={errors.sname}>
                                    <input type="text" name="sname" value={formData.sname} onChange={handleChange}
                                        placeholder="As on mark sheet" className={inputClass('sname')} />
                                </Field>

                                <Field label="Student Contact No" required error={errors.scno}>
                                    <input type="tel" name="scno" value={formData.scno} onChange={handleChange}
                                        maxLength={10} pattern="[0-9]{10}" className={inputClass('scno')} />
                                </Field>

                                <Field label="Email" required error={errors.email}>
                                    <input type="email" name="email" value={formData.email} onChange={handleChange}
                                        className={inputClass('email')} />
                                </Field>

                                <Field label="Date of Birth" required error={errors.sdob}>
                                    <input type="date" name="sdob" value={formData.sdob} onChange={handleChange}
                                        className={inputClass('sdob')} />
                                </Field>

                                <Field label="Place of Birth">
                                    <input type="text" name="spob" value={formData.spob} onChange={handleChange}
                                        className={inputClass('spob')} />
                                </Field>

                                <Field label="Latest School Completed">
                                    <input type="text" name="slsc" value={formData.slsc} onChange={handleChange}
                                        className={inputClass('slsc')} />
                                </Field>

                                <Field label="Nationality">
                                    <input type="text" name="sn" value={formData.sn} readOnly
                                        className="w-full border border-gray-300 rounded px-3 py-2 text-sm bg-white text-gray-800" />
                                </Field>

                                <Field label="Religion">
                                    <SelectWrapper>
                                        <select name="sr" value={formData.sr} onChange={handleChange} className={selectClass('sr')}>
                                            <option value="">Select</option>
                                            {options.religion.map((o) => (
                                                <option key={o.value} value={o.value}>{o.label}</option>
                                            ))}
                                        </select>
                                    </SelectWrapper>
                                </Field>

                                <Field label="Category">
                                    <SelectWrapper>
                                        <select name="sc" value={formData.sc} onChange={handleChange} className={selectClass('sc')}>
                                            <option value="">Select</option>
                                            {options.category.map((o) => (
                                                <option key={o.value} value={o.value}>{o.label}</option>
                                            ))}
                                        </select>
                                    </SelectWrapper>
                                </Field>

                                <Field label="Sub-Caste">
                                    <input type="text" name="ssc" value={formData.ssc} onChange={handleChange}
                                        className={inputClass('ssc')} />
                                </Field>

                                <Field label="Father's Name">
                                    <input type="text" name="sfname" value={formData.sfname} onChange={handleChange}
                                        className={inputClass('sfname')} />
                                </Field>

                                <Field label="Father/Guardian Contact No">
                                    <input type="tel" name="sfcno" value={formData.sfcno} onChange={handleChange}
                                        maxLength={10} pattern="[0-9]{10}" className={inputClass('sfcno')} />
                                </Field>

                            </div>
                        </div>

                        {/* ── Address ── */}
                        <div className="mb-8">
                            <SectionTitle title="Address" />

                            <div className="mb-5">
                                <label className="text-sm text-gray-700 block mb-1">Street Address</label>
                                <textarea name="stasa" value={formData.stasa} onChange={handleChange}
                                    rows={2}
                                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-1 focus:ring-blue-400 resize-y" />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-5">
                                <div>
                                    <label className="text-sm text-gray-700 block mb-1">District</label>
                                    <input type="text" name="stad" value={formData.stad} onChange={handleChange}
                                        className={inputClass('stad')} />
                                </div>
                                <div>
                                    <label className="text-sm text-gray-700 block mb-1">State</label>
                                    <input type="text" name="stas" value={formData.stas} onChange={handleChange}
                                        className={inputClass('stas')} />
                                </div>
                                <div>
                                    <label className="text-sm text-gray-700 block mb-1">Country</label>
                                    <input type="text" name="stac" value={formData.stac} onChange={handleChange}
                                        className={inputClass('stac')} />
                                </div>
                            </div>
                        </div>

                        {footerNote && <p className="text-xs text-gray-500 text-center mb-4">{footerNote}</p>}

                        {/* ── Submit ── */}
                        <div className="flex justify-center mt-8">
                            <button
                                type="submit"
                                disabled={submitting}
                                className="px-10 py-2.5 text-sm font-semibold text-white rounded transition-colors duration-200 disabled:opacity-60"
                                style={{ backgroundColor: '#1a3a5c' }}
                                onMouseEnter={e => e.currentTarget.style.backgroundColor = '#15304e'}
                                onMouseLeave={e => e.currentTarget.style.backgroundColor = '#1a3a5c'}
                            >
                                {submitting ? 'Sending…' : 'Send Enquiry'}
                            </button>
                        </div>

                    </form>
                </div>
            </section>
        </div>
    );
};

export default AdmissionForm;
