import UiEvidence from "../components/project/UiEvidence";
import { Link } from "react-router-dom";
import Container from "../components/common/Container";
import PageLayout from "../components/layout/PageLayout";
import "../styles/commercial.css";

function Evidence({ file, alt, caption, className = "", width, height }) {
  return (
    <figure className={`commercial-evidence ${className}`}>
      <img src={`/images/commercial/${file}`} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
      <figcaption>
        {caption}
        <a className="commercial-evidence-link" href={`/images/commercial/${file}`} target="_blank" rel="noreferrer" aria-label={`${alt} 이미지 크게 보기 (새 탭)`}>이미지 크게 보기 ↗</a>
      </figcaption>
    </figure>
  );
}
export default function CommercialProjectPage() {
  return (
    <PageLayout>
      <article className="commercial-page">
        <Container>
          <header className="commercial-intro">
            <Link className="text-link" to="/#experience">
              실무 사례 목록으로
            </Link>
            <p className="commercial-eyebrow">
              COMMERCIAL WORK / UI DESIGN & IMPLEMENTATION
            </p>
            <h1>웹 UI 설계부터 구현과 운영까지</h1>
            <p className="commercial-lead">
              기관 전용 구매몰의 첫 화면을 업무 중심으로 바꾸고, 여러 화면에
              공통 UI 기준을 적용했습니다. 실제 운영 화면을 중심으로 설계 판단과
              HTML/CSS 구현 범위, 개발팀과 조율한 부분을 나눠 보여드립니다.
            </p>
            <dl className="commercial-meta">
              <div>
                <dt>업무 환경</dt>
                <dd>
                  2014년부터 웹 디자인·퍼블리싱 담당
                  <br />
                  개발자와 협업하는 인하우스 환경
                </dd>
              </div>
              <div>
                <dt>직접 담당</dt>
                <dd>
                  화면 구조·UI 디자인·반응형 HTML/CSS
                  <br />
                  React 환경의 UI 수정 및 구현 검수
                </dd>
              </div>
              <div>
                <dt>협업 범위</dt>
                <dd>
                  동작 세부 구현·백엔드: 개발자 협업
                  <br />
                  운영 콘텐츠: 실무자와 협의
                </dd>
              </div>
            </dl>
            <p className="commercial-note">
              회사·사이트명은 비공개입니다. 이미지는 업무 캡처를 바탕으로
              식별 정보를 가린 편집본이며, 사례에 필요한 영역만 제시합니다.
            </p>
            <nav className="commercial-index" aria-label="실무 사례 목차">
              <a href="#mro-ui">01 MRO 폐쇄몰: 검색·구매의뢰</a>
              <a href="#shared-css">02 공통 버튼 CSS</a>
              <a href="#mobile-ui">03 상품·주문 정보</a>
              <a href="#login-ui">04 로그인·회원가입</a>
              <a href="#category-ui">05 전체 카테고리</a>
              <a href="#shared-ui">06 공통 서비스 UI</a>
              <a href="#discount-ui">07 할인 상품 운영</a>
              <a href="#consulting-ui">08 상담 랜딩</a>
            </nav>
          </header>

          <section id="mro-ui" className="commercial-section">
            <p className="commercial-eyebrow">01 / MRO PROCUREMENT</p>
            <h2>MRO 폐쇄몰 첫 화면에 검색과 구매의뢰를 배치했습니다</h2>
            <p className="commercial-lead">
              2015년 구축 후 처음 개편한 기관 전용 자재 구매 사이트입니다.
              직원들이 필요한 자재를 찾거나 구매를 의뢰하는 두 업무를 기준으로 메인을 재구성했습니다.
            </p>
            <div className="commercial-copy-grid">
              <div>
                <h3>이전: 배너 중심의 메인</h3>
                <p>검색창은 화면 왼쪽에, 구매의뢰는 상단 메뉴에 있었습니다. 화면에서 가장 큰 영역은 안내 배너가 차지했습니다.</p>
              </div>
              <div>
                <h3>개편: 검색과 구매의뢰를 첫 화면에</h3>
                <p>우선순위가 낮은 배너를 걷어내고, 자재를 찾는 검색창과 필요한 품목을 요청하는 구매의뢰 버튼을 나란히 배치했습니다.</p>
              </div>
            </div>
            <div className="commercial-mro-comparison">
              <Evidence file="mro-before.png" alt="왼쪽에 작은 검색창과 중앙에 큰 안내 배너가 있는 이전 메인" caption="개편 전 / 검색은 왼쪽, 구매의뢰는 상단 메뉴" width={1092} height={419} />
              <Evidence file="mro-after.png" alt="검색창과 구매의뢰 버튼을 나란히 배치한 개편 후 메인" caption="개편 후 / 검색과 구매의뢰를 메인 중앙에 배치" width={1279} height={455} />
            </div>
            <h3>다른 화면에서도 바로 검색하고 구매의뢰</h3>
            <p>공통 헤더에도 두 기능을 두어 메인으로 돌아가지 않고 업무를 시작할 수 있도록 구성했습니다.</p>
            <Evidence file="mro-header.png" alt="검색창과 구매의뢰 버튼이 있는 개편 후 공통 헤더" caption="개편 후 / 다른 화면의 공통 헤더 발췌" width={980} height={77} />
            <div className="commercial-constraint">
              <strong>운영 후 사용자 반응</strong>
              <p>기관 직원들의 반응이 좋았다는 의견을 MRO 담당자를 통해 전달받았습니다. 정량 지표는 별도로 수집하지 않았습니다.</p>
            </div>
            <section className="commercial-case-part commercial-mro-requests" id="mro-purchase-requests" aria-labelledby="mro-requests-title">
              <h3 id="mro-requests-title">구매의뢰 33개 항목을 목록 요약과 상세 정보로 구분</h3>
              <p>기존에는 33개 항목이 한 표에 나열돼 가로로 밀어야 필요한 정보를 찾을 수 있었고, 모바일에서는 목록을 보기 어려웠습니다.</p>
              <Evidence
                file="mro-requests-before.png"
                alt="여러 열과 가로 스크롤바가 보이는 기존 구매의뢰 표"
                caption="개편 전 / 가로 스크롤이 필요한 구매의뢰 목록 일부"
                width={1094}
                height={195}
              />
              <div className="commercial-mro-requests__views">
                <div>
                  <h4>모바일 목록: 진행 상태와 다음 행동</h4>
                  <p>상세를 접어도 요청인, 상품명, 가격, 진행 상태를 확인할 수 있습니다. 상품이 등록된 건에는 주문 페이지 링크를 표시해 목록에서 바로 이동하도록 설계했습니다.</p>
                  <Evidence
                    file="mro-requests-mobile.png"
                    alt="등록완료 건에는 쇼핑몰 링크가 있고, 1차승인 건에는 링크가 없는 모바일 의뢰 목록"
                    caption="개편 후 / 상세를 접은 모바일 목록"
                    width={352}
                    height={467}
                  />
                </div>
                <div>
                  <h4>PC 상세: 필요한 정보를 업무별로 확인</h4>
                  <p>요청과 승인 상태, 상품과 규격, 가격과 견적 비교, 참조 링크와 첨부 파일을 구분했습니다. 목록에서 판단한 뒤 추가로 필요한 정보를 펼쳐 볼 수 있도록 구성했습니다.</p>
                  <Evidence
                    file="mro-requests-detail.png"
                    alt="요청 및 승인 상태, 상품 규격, 견적 비교, 첨부 파일 영역을 분리한 PC 상세"
                    caption="개편 후 / PC 상세 정보 일부"
                    width={1242}
                    height={649}
                  />
                </div>
              </div>
              <p className="commercial-note">실제 운영 화면에서 개인정보와 내부 견적 정보를 가렸습니다.</p>
              <div className="commercial-constraint">
                <strong>담당: 구매의뢰 목록·상세 UX/UI 개선</strong>
                <p>의뢰 내역을 한눈에 파악하고 판단하기 좋았다는 의견을 MRO 운영 담당자를 통해 전달받았습니다.</p>
              </div>
            </section>
          </section>
          <section id="shared-css" className="commercial-section ui-proof">
            <p className="commercial-eyebrow">02 / SHARED CSS</p>
            <h2>공통 버튼 클래스로<br />색상 변경을 일괄 반영했습니다</h2>
            <div className="commercial-copy-grid">
              <div><h3>초기 판단 · UI의 색상 사용 절제</h3><p>상품 이미지와 콘텐츠에 브랜드 블루가 많이 사용돼, 주요 버튼에는 다크 컬러 #1F2937을 적용했습니다. 주요·보조 버튼의 스타일을 공통 클래스로 나눠 관리했습니다.</p></div>
              <div><h3>변경 대응 · 브랜드 색상 적용</h3><p>브랜드 색상 적용 요청에 따라 .Abut의 배경색을 #007AC1로 수정했습니다. 해당 클래스를 사용하는 버튼에 변경 사항을 한 번에 반영했습니다. .Bbut는 보조 버튼의 스타일입니다.</p></div>
            </div>
            <div className="ui-proof__grid">
              <UiEvidence file="button-before.jpg" alt="다크 컬러의 기존 담기 버튼" caption="변경 전 · #1F2937" compact />
              <UiEvidence file="button-after.jpg" alt="브랜드 블루를 적용한 담기 버튼" caption="변경 후 · #007AC1" compact />
            </div>
            <h3>직접 작성한 공통 CSS</h3>
            <UiEvidence file="button-css.jpg" alt="Abut와 Bbut로 주요·보조 버튼 스타일을 관리한 실제 CSS" caption="실제 클래스명 유지 · .Abut 주요 버튼 / .Bbut 보조 버튼" compact />
            <h3>다른 화면의 적용 모습</h3>
            <div className="ui-proof__grid ui-proof__grid--three">
              <UiEvidence file="button-more.jpg" alt="목록 더보기 버튼" caption="목록 더보기" compact />
              <UiEvidence file="button-event.jpg" alt="진행 중인 이벤트와 종료된 이벤트 버튼" caption="이벤트 전환" compact />
              <UiEvidence file="button-document.jpg" alt="인증서와 사용설명서 버튼" caption="자료 확인" compact />
            </div>
          </section>
          <section id="mobile-ui" className="commercial-section">
            <p className="commercial-eyebrow">03 / RESPONSIVE UI</p>
            <h2>
              옵션 선택부터 장바구니 담기 확인까지 정리했습니다
            </h2>
            <p className="commercial-lead">
              2015년 모바일 구축 이후, 2025년 말~2026년 초 리뉴얼에서 옵션
              그룹과 상품·주문 정보의 배치를 다시 정리했습니다.
            </p>
            <p className="commercial-constraint">
              <strong>제작 조건</strong> 상품 상세 설명은 카탈로그 이미지를
              그대로 사용하는 방식이었습니다. 해당 영역을 유지하면서 옵션 선택과
              상품·주문 정보의 모바일 배치를 개선했습니다.
            </p>
            <div className="commercial-mobile-grid">
              <div>
                <h3>옵션 전체 구성을 파악할 수 있도록</h3>
                <p>
                  여러 상품의 옵션이 길게 이어져 모바일에서 전체 구성을 파악하기
                  어려웠습니다. 옵션 그룹을 접고 펼쳐 필요한 묶음을 확인하도록
                  제안했습니다.
                </p>
                <h3>직접 구성하고 구현한 화면</h3>
                <p>
                  PC의 가로 표 정보를 모바일의 상품별 세로 블록으로
                  재배치했습니다. 그룹 제목, 상품 정보, 수량 입력과 담기 버튼을
                  구성하고 반응형 HTML·CSS를 직접 작업했습니다.
                </p>
                <h3>동작 설계와 개발 협업</h3>
                <p>
                  첫 그룹만 열고 다른 그룹을 열면 기존 그룹이 닫히도록 동작을
                  정의하고, 세부 구현은 개발자에게 요청했습니다. 현재 운영
                  화면은 그룹이 모두 열린 상태로 시작하며, 접기·펼치기는
                  작동합니다.
                </p>
                <p className="commercial-note">
                  이미지는 옵션 일부를 접은 상태입니다. 요청한 초기 상태·그룹 간
                  연동까지 구현됐다는 의미는 아닙니다.
                </p>
              </div>
              <div className="commercial-product-comparison">
                <Evidence file="product-desktop-fields.png" alt="데스크톱 상품 표의 가격·재고·수량·담기 영역" caption="데스크톱 / 회사·상품 식별정보가 있는 열을 제외한 구매 정보" />
                <Evidence file="options.png" alt="접힌 옵션 그룹과 펼친 모바일 상품 정보 블록" caption="모바일 / 일부 그룹을 접은 상태의 비식별 편집본" />
                <p className="commercial-note">서로 다른 상품의 화면이며, 금액이 아닌 정보 배치 방식을 비교합니다. 초기에는 전체 그룹이 열려 있으며 그룹 간 자동 연동은 미반영입니다.</p>
              </div>
            </div>
            <div className="commercial-copy-grid commercial-cart-feedback">
              <div>
                <h3>담기 이후의 결과 확인</h3>
                <p>이전에는 담기 버튼을 눌러도 결과를 알려주는 표시가 없었습니다. 같은 화면에서 장바구니에 담겼다는 메시지를 확인하도록 구성했습니다.</p>
              </div>
              <Evidence file="cart-confirmation.png" alt="상품을 장바구니에 담았다는 안내 메시지" caption="현재 / 장바구니에 담긴 결과를 화면 안에서 안내" />
            </div>
            <div className="commercial-mobile-grid commercial-mobile-grid--checkout">
              <div>
                <h3>상품 정보·주문금액·증빙정보를 구분</h3>
                <p>
                  상품별 정보와 주문 전체의 금액을 서로 다른 영역으로
                  묶었습니다. 금액 영역은 구매액·부가세·배송비·합계를 항목별로
                  정렬하고, 증빙정보는 별도 입력 영역에 배치했습니다.
                </p>
                <p>
                  정보 묶음과 화면 디자인, HTML·CSS를 직접 구성했습니다. 이번
                  사례는 해당 영역의 정보 배치와 반응형 구현을 다룹니다.
                </p>
                <p className="commercial-note">
                  결제수단 선택과 배송문의 영역은 사례 범위에서 제외했습니다.
                </p>
                <h3>구현 환경에서 이어지는 작업</h3>
                <p>
                  퍼블리싱 결과를 개발팀에 전달한 뒤에도 React 파일의 화면
                  구조와 CSS를 수정하고 커밋했습니다. 홈페이지는 인수인계받은
                  절차에 따라 운영 서버 반영까지 담당합니다.
                </p>
              </div>
              <div className="commercial-order-comparison">
                <Evidence file="order-before.png" alt="이전 모바일 주문 정보 배치" caption="이전 / 표와 행 구분 중심" />
                <Evidence file="order-after.png" alt="현재 모바일 상품·주문금액·증빙정보 구분" caption="현재 / 정보 영역별 구분" />
                <p className="commercial-note">상품과 주문 조건이 다른 화면입니다. 정보 배치를 비교하며, 이전 화면의 쿠폰은 현재 운영 기능이 아닙니다.</p>
              </div>
            </div>
          </section>
          <section id="login-ui" className="commercial-section">
            <p className="commercial-eyebrow">04 / ACCOUNT ENTRY</p>
            <h2>로그인과 회원가입을 반응형 흐름으로 통합했습니다</h2>
            <div className="commercial-copy-grid">
              <div><h3>PC·모바일에서 달랐던 진입 경로</h3>
                <p>데스크톱과 모바일 쇼핑몰을 따로 운영하면서 입력창과 로그인 방법, 회원가입 경로의 배치도 달랐습니다. 반응형 전환에 맞춰 로그인 UI를 공통 구조로 교체했습니다.</p></div>
              <div><h3>로그인 방법과 다음 행동을 명확하게</h3>
                <p>입력창 위에 항목명을 두고, 기본 로그인과 소셜 로그인, 회원가입, 비회원 주문조회를 한 화면에 배치했습니다. 화면 구성과 HTML·CSS를 직접 작업했습니다.</p></div>
            </div>
            <div className="commercial-login-grid">
              <Evidence file="login-desktop-before.png" alt="이전 데스크톱 로그인 화면" caption="이전 데스크톱 / 입력창 옆 로그인 버튼과 하단의 계정·소셜 로그인 경로" />
              <Evidence file="login-mobile-before.png" alt="이전 모바일 로그인 화면" caption="이전 모바일 / 기본 로그인과 계정 찾기·회원가입" />
              <Evidence file="login-current.png" alt="현재 공통 로그인 UI" caption="현재 공통 UI / 로그인 방법·회원가입·비회원 주문조회 경로" />
            </div>
            <div className="commercial-copy-grid commercial-account-addition">
              <div>
                <h3>회원가입의 약관 동의도 공통화</h3>
                <p>이전 모바일 화면에서 한 번에 받던 약관 동의를 항목별로 나눴습니다. 필수 약관은 각각 동의하도록 하고, 간편가입 경로는 별도로 배치했습니다.</p>
              </div>
              <Evidence file="signup-current.png" alt="필수 약관을 항목별로 동의하고 간편가입을 별도로 선택하는 화면" caption="현재 / 약관 본문은 비공개 처리" />
            </div>
          </section>
          <section id="category-ui" className="commercial-section">
            <p className="commercial-eyebrow">05 / CATEGORY NAVIGATION</p>
            <h2>전체 카테고리를 대분류별 가로 목록으로 재배치했습니다</h2>
            <p className="commercial-lead">
              모든 분류를 한 페이지에 보여주는 조건은 유지했습니다.
              하위 항목 수가 늘어날 때 분류 사이에 큰 빈 공간이 생기지 않도록 목록 방향을 바꿨습니다.
            </p>
            <div className="commercial-process-grid">
              <div>
                <h3>이전: 대분류별 세로 열</h3>
                <p>가장 긴 열이 끝나야 다음 대분류가 시작돼, 항목이 적은 열 아래에 빈 공간이 남았습니다.</p>
                <Evidence file="category-before-columns.png" alt="여러 대분류가 세로 열로 나란히 늘어선 이전 카테고리" caption="이전 / 대분류별 고정 열" />
                <Evidence file="category-before-gap.png" alt="한 열만 길게 이어져 왼쪽에 크게 빈 공간이 생긴 이전 카테고리" caption="이전 / 항목 수 차이로 생긴 빈 공간" />
              </div>
              <div>
                <h3>현재: 대분류별 가로 목록</h3>
                <p>하위 항목이 많으면 같은 대분류 안에서 줄이 바뀌고, 다음 대분류는 그 목록 바로 아래에서 시작합니다.</p>
                <Evidence file="category-after.png" alt="대분류 이름 아래 하위 항목을 가로로 펼치고 다음 분류를 이어 배치한 화면" caption="현재 / 하위 항목은 같은 대분류 안에서 줄바꿈" />
              </div>
            </div>
          </section>
          <section id="shared-ui" className="commercial-section">
            <p className="commercial-eyebrow">06 / SHARED UI</p>
            <h2>
              같은 서비스군의 표현을 맞추고,
              <br />
              안내 내용에 따라 배치를 달리했습니다
            </h2>
            <div className="commercial-copy-grid">
              <div>
                <h3>반복되는 화면의 기준</h3>
                <p>
                  본사·자회사별 컬러를 구분하고 서비스 사이트 4~5개의 버튼, 헤더·푸터 표현을 정리했습니다. 각 서비스의 로고와 실제 업무 절차는 유지했습니다.
                </p>
              </div>
              <div>
                <h3>공통 표현과 필요한 차이</h3>
                <p>
                  AS·렌탈은 아이콘과 화살표로 진행 흐름을 보여주고, 교정은
                  단계별 설명과 신청 버튼을 세로로 배치했습니다. 절차 자체를
                  통일하기보다 안내 표현에 공통 기준을 적용했습니다.
                </p>
              </div>
            </div>
            <div className="commercial-process-grid">
              <div>
                <Evidence
                  file="service-as.jpg"
                  alt="AS의 입고·방문 서비스 절차 안내"
                  caption="AS / 입고·방문 절차를 아이콘과 흐름으로 안내"
                />
                <Evidence
                  file="service-rental.jpg"
                  alt="렌탈 신청에서 계약 종료까지의 단계 안내"
                  caption="렌탈 / 단계명 아래에 설명을 배치"
                />
              </div>
              <Evidence
                file="calibration.png"
                alt="교정 서비스의 단계별 설명과 신청 버튼, 연락처 비공개"
                caption="교정 / 긴 설명과 실행 버튼이 필요한 세로 단계 구성"
              />
            </div>
            <p className="commercial-note">
              위 캡처는 프로세스 안내 표현의 사례입니다. 공통 헤더·푸터와 전체
              버튼 체계는 별도 실무 범위이며, 이 이미지에 모두 포함되지는
              않습니다.
            </p>
          </section>
          <section id="discount-ui" className="commercial-section">
            <p className="commercial-eyebrow">07 / PRODUCT EXPOSURE & INFORMATION</p>
            <h2>
              할인 상품의 노출 방식과
              <br />
              구매 판단 정보를 개선했습니다
            </h2>
            <div className="commercial-case-part">
              <h3>쇼핑몰 · 이벤트 상품을 메인에서 상시 노출</h3>
              <p className="commercial-status">현재 운영 중</p>
              <div className="commercial-copy-grid">
                <div><h4>기존 운영에서 찾은 개선점</h4><p>영업팀은 장기 재고 상품을 매번 이벤트 방식으로 판매했습니다. 리뉴얼 과정에서 이벤트 배너 공간을 별도로 차지하지 않고 상품을 지속적으로 노출하도록 ‘스페셜가격’ 전용 영역을 제안했습니다.</p></div>
                <div><h4>제안부터 화면 적용까지</h4><p>웹·모바일 UI 구성과 HTML·CSS를 직접 작업했습니다. 제안한 영역은 실제 서비스에 반영되어 현재 운영 중입니다.</p></div>
              </div>
              <Evidence file="special-price.png" alt="메인 스페셜가격 영역의 상품 카드와 할인율, 특가 상품 더보기" caption="메인 특가 영역 / 회사·상품 식별정보를 가린 캡처 기반 편집 이미지" />
            </div>
            <div className="commercial-case-part">
              <h3>중고판매 서비스 · 할인율에 상품별 사유 추가</h3>
              <p className="commercial-status">운영 반영 중</p>
            <div className="commercial-copy-grid">
              <div>
                <h3>실무자 요청에 더한 정보</h3>
                <p>
                  상품마다 할인율이 달라 할인율을 강조해 달라는 요청을
                  받았습니다. 사용자가 차이를 이해할 수 있도록 할인 사유도 함께
                  표시하자고 제안했습니다.
                </p>
              </div>
              <div>
                <h3>서비스 화면의 확장</h3>
                <p>
                  중고판매 서비스에는 상품 상세페이지를 추가하고 서비스 사이트의
                  버튼 스타일을 적용했습니다. 사진 등 자주 바뀌는 항목은
                  관리자가 수정하도록 요청했으며, 관리자 기능은 개발팀이
                  구현했습니다.
                </p>
              </div>
            </div>
            <Evidence
              file="discount.png"
              alt="제품 정보를 가린 할인율과 추천 이유 표시 예시"
              caption="현재 작업 화면 일부 / 할인율·추천 이유 표시 개선은 운영 반영 중"
            />
            <p className="commercial-note">
              진행 중인 사례입니다. 반영 완료 후의 이용 성과나 구매 전환 개선은
              측정하지 않았습니다.
            </p>
            </div>
          </section>
          <section id="consulting-ui" className="commercial-section">
            <p className="commercial-eyebrow">08 / CONSULTATION LANDING</p>
            <h2>상담 신청 목적에 맞춰<br />원페이지 랜딩을 제안했습니다</h2>
            <div className="commercial-copy-grid">
              <div><h3>목적에 맞는 페이지 구성</h3><p>담당자가 구성 방향을 정하기 어려워하던 상황에서, 상담을 받는 목적에 맞춰 원페이지 랜딩을 추천했습니다. 사업 소개와 제품 안내, 컨설팅 절차를 순서대로 구성하고 마지막에 상담 요청 버튼을 배치했습니다.</p></div>
              <div><h3>직접 제작하고 실제 운영</h3><p>페이지 구성·디자인·퍼블리싱을 직접 담당했으며 제안한 형태로 제작해 한동안 운영했습니다. 이후 회사 방침에 따라 다른 상담 경로로 전환해 현재는 해당 페이지를 운영하지 않습니다.</p></div>
            </div>
            <Evidence file="consult-process.png" alt="접수부터 상담·제안·검토·계약·설치·유지보수까지의 컨설팅 절차" caption="페이지 내 컨설팅 절차 안내 / 원본 시안에서 발췌" />
            <Evidence file="consult-cta.png" alt="페이지 하단의 상담 요청하기 버튼" caption="페이지 하단 / 상담 요청으로 연결하는 버튼" className="commercial-consult-cta" />
            <p className="commercial-note">상단 메인과 회사 식별정보는 제외하고 해당 영역만 발췌했습니다. 상담 전환 성과는 측정하지 않았습니다.</p>
          </section>
          <footer className="commercial-end">
            <h2>
              UI의 기준을 정하고
              <br />
              실제 화면에 맞춰 조정해왔습니다
            </h2>
            <p>
              개인 프로젝트에서는 정보구조와 기본 UI 기준을 확장해보고, 구현된
              화면을 검수하며 HTML·CSS를 수정했습니다.
            </p>
            <Link className="text-link" to="/projects/sli-scientific">
              SLI Scientific 사례 보기 →
            </Link>
          </footer>
        </Container>
      </article>
    </PageLayout>
  );
}
