import re
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
APP = (ROOT / "assets/js/app.js").read_text(encoding="utf-8")
COURSE = (ROOT / "learning/export_station_practical_course.md").read_text(encoding="utf-8")
GUIDE = (ROOT / "resources/Complete_Practical_Guide.md").read_text(encoding="utf-8")


class PracticalContentTests(unittest.TestCase):
    def test_microbiology_count_example(self):
        result = 48 / (10**-4 * 0.1)
        self.assertAlmostEqual(result, 4.8e6)
        self.assertIn("4.8×10⁶ CFU/g", COURSE)

    def test_pesticide_residue_units_example(self):
        result_mg_per_kg = 0.020 * 0.010 / 0.005
        self.assertAlmostEqual(result_mg_per_kg, 0.040)
        self.assertIn("0.040 mg/kg", COURSE)
        self.assertIn("ليس MRL ولا حدًا قانونيًا", COURSE)

    def test_acidity_and_moisture_examples(self):
        acid_g_per_100g = (0.0005 * 64.0) / 10.0 * 100
        moisture_percent = (5.00 - 4.40) / 5.00 * 100
        self.assertAlmostEqual(acid_g_per_100g, 0.32)
        self.assertAlmostEqual(moisture_percent, 12.0)
        self.assertIn("0.32 g/100 g", COURSE)
        self.assertIn("12.0%", COURSE)

    def test_virtual_case_has_ten_unique_stages_and_numeric_input(self):
        block = APP.split("const virtualCaseSteps = [", 1)[1].split("\n];", 1)[0]
        titles = re.findall(r'title:\s*"([^"]+)"', block)
        questions = re.findall(r'question:\s*"([^"]+)"', block)
        self.assertEqual(len(titles), 10)
        self.assertEqual(len(set(titles)), 10)
        self.assertEqual(len(questions), 10)
        self.assertEqual(len(set(questions)), 10)
        self.assertIn("numericAnswer: 4800000", block)
        self.assertIn("writeStore(STORAGE.virtual, virtual)", APP)

    def test_required_lessons_and_devices_are_present(self):
        topics = [
            "Total Viable Count",
            "Total Coliforms",
            "Salmonella spp.",
            "Listeria monocytogenes",
            "Enterobacteriaceae",
            "Yeasts and Molds",
            "Surface Swab Testing",
            "Environmental Monitoring",
            "QuEChERS",
            "Matrix effect",
            "Recovery",
            "UV-Vis",
            "ICP-MS",
            "Stomacher",
        ]
        for topic in topics:
            with self.subTest(topic=topic):
                self.assertIn(topic, COURSE)

    def test_duplicate_interview_placeholder_is_removed(self):
        self.assertNotIn("ابدئي بالمعلومة ببساطة، اشرحي المصطلح الإنجليزي", GUIDE)
        self.assertIn("مقابلات موقفية حسب الوظيفة", GUIDE)

    def test_guide_section_has_direct_read_and_download_actions(self):
        section = APP.split('class="guide-downloads"', 1)[1].split("</section>", 1)[0]
        self.assertIn("الدليل العملي الكامل", section)
        self.assertIn('href="resources/Complete_Practical_Guide.pdf"', section)
        self.assertIn("اقرأ الدليل PDF", section)
        self.assertIn('href="resources/Complete_Practical_Guide.docx" download=', section)
        self.assertIn("حمّل الدليل Word", section)


if __name__ == "__main__":
    unittest.main()
