import Hero from "@/components/Hero";
import Section from "@/components/Section";
import StatCard from "@/components/StatCard";
import FeatureCard from "@/components/FeatureCard";
import ImageReveal from "@/components/ImageReveal";
import ScrollProgress from "@/components/ScrollProgress";
import FloatingNav from "@/components/FloatingNav";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Blocks, Ruler, Calendar, Users, Eye, Mountain, Star, BookOpen } from "lucide-react";

import gizaMain from "@/assets/giza-main.jpg";
import pyramidPanorama from "@/assets/pyramid-panorama.jpg";
import sphinx from "@/assets/sphinx.jpg";
import pyramidInterior from "@/assets/pyramid-interior.jpg";
import orion from "@/assets/orion.jpg";

const Index = () => {
  return (
    <main className="min-h-screen">
      <ScrollProgress />
      <FloatingNav />
      <Hero />

      {/* Journey Section */}
      <Section id="journey" title="Hành Trình Vào Thế Giới Kim Tự Tháp">
        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard
            icon={<Mountain size={32} />}
            title="Lăng Mộ Hoàng Gia"
            description="Kim tự tháp được xây dựng như lăng mộ khổng lồ cho các Pharaoh, chứng tỏ sự chuẩn bị cho cuộc sống vĩnh hằng."
            delay={0.1}
          />
          <FeatureCard
            icon={<Star size={32} />}
            title="Biểu Tượng Quyền Lực"
            description="Những công trình này thể hiện quyền lực tuyệt đối và khả năng tổ chức của các vị vua Ai Cập."
            delay={0.2}
          />
          <FeatureCard
            icon={<Eye size={32} />}
            title="Quần Thể Giza"
            description="Kim tự tháp Khufu, Khafre, Menkaure cùng với Tượng Nhân Sư huyền thoại tạo nên quần thể kiến trúc vĩ đại."
            delay={0.3}
          />
        </div>
      </Section>

      {/* Great Pyramid Stats */}
      <Section 
        id="giza"
        title="Đại Kim Tự Tháp Giza"
        subtitle="Công Trình Vĩ Đại Nhất"
        dark
      >
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <StatCard
            icon={<Blocks size={32} />}
            value="2.3M"
            label="Khối đá được sử dụng"
            delay={0.1}
          />
          <StatCard
            icon={<Ruler size={32} />}
            value="146.6m"
            label="Chiều cao ban đầu"
            delay={0.2}
          />
          <StatCard
            icon={<Calendar size={32} />}
            value="2560 TCN"
            label="Năm xây dựng"
            delay={0.3}
          />
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <ImageReveal
            src={gizaMain}
            alt="Đại Kim Tự Tháp Giza"
            className="shadow-2xl shadow-primary/20"
            delay={0.2}
          />
          <motion.div 
            className="space-y-4"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <p className="text-lg text-foreground">
              Đại Kim Tự Tháp hay còn gọi là Kim Tự Tháp Khufu, là kỳ quan duy nhất còn sót lại trong Bảy kỳ quan Thế giới cổ đại.
            </p>
            <p className="text-muted-foreground">
              Số lượng khối đá khổng lồ được sử dụng cho công trình này lên tới 2.5 triệu khối đá. Kim Tự Tháp Giza là công trình cao nhất thế giới trong gần 4 thiên niên kỷ.
            </p>
            <p className="text-muted-foreground">
              Được xây dựng dưới triều đại Pharaoh Khufu, đây là một kỳ công kiến trúc phi thường.
            </p>
          </motion.div>
        </div>
      </Section>

      {/* Eternal Wonder */}
      <Section id="eternal" title="Kỳ Quan Vĩnh Cửu">
        <div className="relative">
          <ImageReveal
            src={pyramidPanorama}
            alt="Vẻ đẹp hùng vĩ của Kim Tự Tháp"
            className="shadow-2xl shadow-primary/20 w-full"
            delay={0.2}
          />
          <motion.div 
            className="mt-6 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Ánh sáng mặt trời làm nổi bật từng khối đá đã vượt qua thử thách của thời gian, ghi lại vẻ đẹp hùng vĩ của Đại Kim Tự Tháp Giza.
            </p>
          </motion.div>
        </div>
      </Section>

      {/* Khafre & Sphinx */}
      <Section 
        id="sphinx"
        title="Kim Tự Tháp Khafre và Tượng Nhân Sư"
        subtitle="Bí Ẩn"
        dark
      >
        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Card className="overflow-hidden card-glow group">
              <div className="relative overflow-hidden">
                <motion.img
                  src={sphinx}
                  alt="Tượng Nhân Sư"
                  className="w-full h-64 object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            <CardContent className="p-6">
              <h3 className="text-2xl font-bold text-gradient-gold mb-4">
                Kim Tự Tháp Khafre (Chefren)
              </h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Cao 136 mét, được xây dựng cho con trai của Khufu, Pharaoh Khafre</li>
                <li>• Vẫn còn giữ lại một phần vỏ đá vôi đánh bóng ở đỉnh</li>
                <li>• Được đặt trên một nền đá cao hơn, khiến nó trông cao hơn cả Kim Tự Tháp Khufu</li>
              </ul>
            </CardContent>
          </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Card className="overflow-hidden card-glow">
              <CardContent className="p-6 flex flex-col justify-center h-full">
              <h3 className="text-2xl font-bold text-gradient-gold mb-4">
                Tượng Nhân Sư Lớn
              </h3>
              <p className="text-lg text-muted-foreground mb-4">
                Tượng Nhân Sư (Sphinx) với thân sư tử và đầu người (được cho là Pharaoh Khafre) là biểu tượng bảo vệ tâm linh và quyền lực, hướng ánh mắt về phía Đông.
              </p>
              <div className="mt-4 p-4 bg-primary/10 rounded-lg border border-primary/20">
                <p className="text-primary font-semibold">
                  Một trong những công trình điêu khắc đá lớn nhất và cổ xưa nhất thế giới
              </p>
            </div>
          </CardContent>
        </Card>
          </motion.div>
        </div>
      </Section>

      {/* Construction Techniques */}
      <Section 
        id="construction"
        title="Kỹ Thuật Xây Dựng Đỉnh Cao"
        subtitle="Của Người Ai Cập Cổ Đại"
      >
        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard
            icon={<Users size={32} />}
            title="Lực Lượng Lao Động"
            description="Hơn 20.000 – 30.000 thợ xây, kiến trúc sư và kỹ sư tham gia. Họ được trả công, không phải nô lệ và làm việc theo ca luân phiên."
            delay={0.1}
          />
          <FeatureCard
            icon={<Ruler size={32} />}
            title="Độ Chính Xác"
            description="Các khối đá được vận chuyển từ các mỏ xa xôi chủ yếu qua sông Nile và ráp lại với độ chính xác đáng kinh ngạc gần như không có khe hở."
            delay={0.2}
          />
          <FeatureCard
            icon={<BookOpen size={32} />}
            title="Bí Ẩn Vận Chuyển"
            description="Bí ẩn về các phương pháp và công cụ họ sử dụng để nâng và di chuyển các khối đá nặng hàng tấn vẫn còn là chủ đề tranh cãi."
            delay={0.3}
          />
        </div>
      </Section>

      {/* Interior Mysteries */}
      <Section 
        id="interior"
        title="Bí Ẩn Bên Trong Kim Tự Tháp"
        subtitle="Hệ Thống Phức Tạp"
        dark
      >
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <ImageReveal
            src={pyramidInterior}
            alt="Cấu trúc nội bộ Kim Tự Tháp"
            className="shadow-2xl shadow-primary/20"
            delay={0.2}
          />
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div>
              <h3 className="text-xl font-bold text-primary mb-2">Hành Lang Xuống</h3>
              <p className="text-muted-foreground">Lối dốc dẫn vào cấu trúc nội bộ</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-primary mb-2">Đại Hành Lang</h3>
              <p className="text-muted-foreground">Hành lang lớn hướng tới buồng vua với kiến trúc ấn tượng</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-primary mb-2">Buồng Vua & Nữ Hoàng</h3>
              <p className="text-muted-foreground">Các phòng chôn cất chính với nhiều bí ẩn chưa được giải mã</p>
            </div>
            <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
              <p className="text-sm text-muted-foreground">
                Dự án ScanPyramids (2015-nay) sử dụng công nghệ muon tomography để phát hiện các khoang trống và phòng ẩn chưa được khám phá.
              </p>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Astronomy Connection */}
      <Section 
        id="astronomy"
        title="Kim Tự Tháp Và Thiên Văn Học"
        subtitle="Kết Nối Với Vũ Trụ"
      >
        <div className="grid md:grid-cols-2 gap-8 items-center mb-12">
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div>
              <h3 className="text-xl font-bold text-primary mb-3">Sự Thẳng Hàng của Orion</h3>
              <p className="text-muted-foreground">
                Ba kim tự tháp lớn tại Giza được sắp xếp gần như thẳng hàng với ba ngôi sao chính trên vành đai của chòm sao Orion, tượng trưng cho vị thần Osiris.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-primary mb-3">Định Hướng Cực Bắc</h3>
              <p className="text-muted-foreground">
                Hướng của các cạnh kim tự tháp được căn chỉnh chính xác gần như hoàn hảo về phía cực Bắc Trái Đất, thể hiện trình độ đo đạc vượt trội.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-primary mb-3">Cầu Nối Tâm Linh</h3>
              <p className="text-muted-foreground">
                Hình dạng kim tự tháp tượng trưng cho tia nắng mặt trời (thần Ra) chiếu xuống đất, tạo ra cầu nối cho linh hồn Pharaoh thăng thiên.
              </p>
            </div>
          </motion.div>
          <ImageReveal
            src={orion}
            alt="Liên hệ thiên văn học"
            className="shadow-2xl shadow-primary/20"
            delay={0.2}
          />
        </div>
      </Section>

      {/* Conclusion */}
      <Section 
        id="conclusion"
        title="Di Sản Vĩnh Cửu Của Nhân Loại"
        dark
      >
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Card className="h-full card-glow">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gradient-gold mb-4">
                  Minh Chứng Văn Hóa
                </h3>
                <p className="text-muted-foreground">
                  Kim tự tháp không chỉ là công trình xây dựng mà còn là minh chứng cho sự hiểu biết sâu sắc về nền văn hóa rực rỡ của Ai Cập cổ đại.
                </p>
              </CardContent>
            </Card>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="h-full card-glow">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gradient-gold mb-4">
                  Bí Ẩn Đang Chờ
                </h3>
                <p className="text-muted-foreground">
                  Đã được nghiên cứu hàng thế kỷ, nhưng kim tự tháp vẫn còn nhiều bí ẩn về mục đích và kỹ thuật xây dựng đang chờ sự giải mã.
                </p>
              </CardContent>
            </Card>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Card className="h-full card-glow">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gradient-gold mb-4">
                  Kết Nối Lịch Sử
                </h3>
                <p className="text-muted-foreground">
                  Những công trình này kết nối chúng ta với quá khứ huy hoàng và khả năng sáng tạo vô tận của con người.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <motion.div 
          className="text-center max-w-3xl mx-auto"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <p className="text-2xl text-primary font-semibold italic glow-text">
            "Kim tự tháp không chỉ được xây dựng trên sa mạc mà còn trên sự ngưỡng mộ và niềm tin vĩnh cửu."
          </p>
        </motion.div>
      </Section>

      {/* Footer */}
      <footer className="relative bg-background border-t border-border py-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent" />
        <motion.div 
          className="container mx-auto px-4 text-center text-muted-foreground relative z-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-sm md:text-base">© 2024 Khám Phá Kim Tự Tháp. Kỳ quan vĩ đại của nhân loại.</p>
        </motion.div>
      </footer>
    </main>
  );
};

export default Index;
